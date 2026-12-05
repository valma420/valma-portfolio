import { createHmac } from "node:crypto";
import { checkBotId } from "botid/server";
import { z } from "zod";

const recipient = "vm.valentinamasso@gmail.com";
const previewRecipient = "delivered@resend.dev";
const bodyLimit = 32 * 1024;
const singleLine = /^[^\u0000-\u001f\u007f]*$/;
const contactSchema = z.object({
  firstName: z.string().trim().min(1).max(80).regex(singleLine),
  lastName: z.string().trim().max(80).regex(singleLine).default(""),
  email: z.email().max(254).regex(singleLine),
  message: z.string().trim().min(1).max(2000).refine((value) => !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)),
  language: z.enum(["es", "en"]).default("en"),
  website: z.string().max(2000).default(""),
  submissionId: z.uuid().optional(),
});

type ResultCode = "sent" | "invalid" | "forbidden" | "blocked" | "too_large" | "unsupported" | "limited" | "unavailable" | "uncertain";
type Language = "es" | "en";

const messages: Record<Language, Record<ResultCode, string>> = {
  es: {
    sent: "Tu mensaje fue enviado. Gracias por escribir.",
    invalid: "Revisá los campos del formulario e intentá nuevamente.",
    forbidden: "Abrí el formulario desde este sitio para enviar tu mensaje.",
    blocked: "No pudimos verificar este envío. Tus datos siguen en el formulario para reintentar, o podés escribir por email.",
    too_large: "El mensaje supera el tamaño permitido. Acortalo e intentá nuevamente.",
    unsupported: "Usá el formulario de contacto para enviar tu mensaje.",
    limited: "Se alcanzó el límite de envíos. Esperá un minuto e intentá nuevamente.",
    unavailable: "El envío no está disponible en este momento. Podés escribir al correo de contacto.",
    uncertain: "No pudimos confirmar el envío. Reintentá con el mismo mensaje o escribí al correo de contacto.",
  },
  en: {
    sent: "Your message has been sent. Thank you for getting in touch.",
    invalid: "Check the form fields and try again.",
    forbidden: "Open the contact form on this website to send your message.",
    blocked: "We could not verify this submission. Your details remain in the form to retry, or you can email us.",
    too_large: "The message exceeds the size limit. Shorten it and try again.",
    unsupported: "Use the contact form to send your message.",
    limited: "The sending limit has been reached. Wait a minute and try again.",
    unavailable: "Sending is currently unavailable. You can use the contact email instead.",
    uncertain: "We could not confirm the send. Retry with the same message or use the contact email.",
  },
};

function result(request: Request, status: number, code: ResultCode, language: Language = "en") {
  const headers = new Headers({
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Content-Security-Policy": "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    "Vary": "Accept",
  });
  if (status === 429) headers.set("Retry-After", "60");
  if (request.headers.get("accept")?.includes("application/json")) {
    return Response.json({ ok: code === "sent", code }, { status, headers });
  }
  headers.set("Content-Type", "text/html; charset=utf-8");
  const title = language === "es" ? "Contacto — VALMA" : "Contact — VALMA";
  const back = language === "es" ? "Volver al contacto" : "Back to contact";
  const retry = language === "es"
    ? "Usá el botón Atrás del navegador para conservar lo escrito."
    : "Use your browser's Back button to keep what you wrote.";
  return new Response(`<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title></head><body><main><h1>${title}</h1><p>${messages[language][code]}</p>${code === "sent" ? "" : `<p>${retry}</p>`}<p><a href="/contacto">${back}</a></p><p><a href="mailto:${recipient}">${recipient}</a></p></main></body></html>`, { status, headers });
}

async function readBody(request: Request) {
  const length = request.headers.get("content-length");
  if (length && (!/^\d+$/.test(length) || Number(length) > bodyLimit)) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > bodyLimit) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

function sameOrigin(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  // Next can build its internal URL with localhost even when a browser uses the public host.
  const url = new URL(request.url);
  const host = request.headers.get("host") ?? url.host;
  const forwardedProtocol = request.headers.get("x-forwarded-proto");
  const protocol = forwardedProtocol === "https" || forwardedProtocol === "http" ? forwardedProtocol + ":" : url.protocol;
  const origin = `${protocol}//${host.toLowerCase()}`;
  const suppliedOrigin = request.headers.get("origin");
  if (suppliedOrigin !== null) return suppliedOrigin === origin;
  const referer = request.headers.get("referer");
  if (!referer) return true;
  try {
    return new URL(referer).origin === origin;
  } catch {
    return false;
  }
}

export async function handleContact(
  request: Request,
  verifyBot: () => Promise<unknown> = () => checkBotId({ advancedOptions: { checkLevel: "basic" } }),
) {
  if (!sameOrigin(request)) return result(request, 403, "forbidden");
  const mediaType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (mediaType !== "application/x-www-form-urlencoded") return result(request, 415, "unsupported");

  let body: string | null;
  try {
    body = await readBody(request);
  } catch {
    return result(request, 400, "invalid");
  }
  if (body === null) return result(request, 413, "too_large");
  const fields = new URLSearchParams(body);
  const language = fields.get("language") === "es" ? "es" : "en";
  const seen = new Set<string>();
  for (const key of fields.keys()) {
    if (seen.has(key)) return result(request, 400, "invalid", language);
    seen.add(key);
  }
  const parsed = contactSchema.safeParse({
    ...Object.fromEntries(fields),
    email: fields.get("email")?.trim(),
    message: fields.get("message")?.replace(/\r\n?/g, "\n"),
    submissionId: fields.get("submissionId") || undefined,
  });
  if (!parsed.success) return result(request, 400, "invalid", language);
  const data = parsed.data;
  try {
    const verdict = await verifyBot();
    const isBot = typeof verdict === "object" && verdict !== null && "isBot" in verdict
      ? verdict.isBot
      : undefined;
    if (isBot === true) return result(request, 403, "blocked", language);
    if (isBot !== false) return result(request, 503, "blocked", language);
  } catch {
    return result(request, 503, "blocked", language);
  }
  if (data.website.trim()) return result(request, 200, "sent", language);

  const apiKey = process.env.RESEND_API_KEY;
  const domain = process.env.RESEND_EMAIL_DOMAIN?.trim().toLowerCase();
  if (!apiKey || domain !== "valmagraphic.com") {
    return result(request, 503, "unavailable", language);
  }
  const name = [data.firstName, data.lastName].filter(Boolean).join(" ");
  const mail = {
    from: `VALMA <web@${domain}>`,
    to: [process.env.VERCEL_ENV === "preview" ? previewRecipient : recipient],
    reply_to: data.email,
    subject: "Consulta de diseño / VALMA",
    text: `Consulta desde valmagraphic.com\n\nNombre: ${name}\nEmail: ${data.email}\n\nMensaje:\n${data.message}`,
  };
  // Native retries have no UUID. Resend keeps this payload key for 24 hours.
  const idempotencyKey = createHmac("sha256", apiKey)
    .update(JSON.stringify([data.submissionId ?? "native", mail]))
    .digest("hex");
  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `contact/${idempotencyKey}`,
      },
      body: JSON.stringify(mail),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (response.status === 429) return result(request, 429, "limited", language);
    if (response.status >= 500 || response.status === 409) return result(request, 504, "uncertain", language);
    if (!response.ok) return result(request, 503, "unavailable", language);
    const receipt: unknown = await response.json();
    if (typeof receipt !== "object" || receipt === null || !("id" in receipt) || typeof receipt.id !== "string" || !receipt.id.trim()) {
      return result(request, 504, "uncertain", language);
    }
  } catch {
    return result(request, 504, "uncertain", language);
  }
  return result(request, 200, "sent", language);
}
