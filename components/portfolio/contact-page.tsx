"use client";

import { DiagonalArrow } from "./diagonal-arrow";
import { useRef, useState, type FormEvent } from "react";
import { SiteNavigation } from "./site-navigation";
import { RevealText, useScrollReveal } from "./scroll-reveal";
import { useLanguage, usePageMetadata } from "./language-provider";
import common from "./records.module.css";
import s from "./contact-page.module.css";

const email = "vm.valentinamasso@gmail.com";
type SubmissionStatus = "idle" | "sending" | "sent" | "invalid" | "blocked" | "limited" | "uncertain" | "unavailable";

export function ContactPage() {
  const { language, toggleLanguage } = useLanguage();
  const es = language === "es";
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const inFlight = useRef(false);
  const attempt = useRef<{ payload: string; id: string } | null>(null);
  const sending = status === "sending";
  const details = useScrollReveal<HTMLElement>(s.details, 90);
  const contactForm = useScrollReveal<HTMLFormElement>(s.form, 150);
  usePageMetadata(es ? "Contacto — VALMA" : "Contact — VALMA", es ? "Contactá a Valentina Massó para conversar sobre tu proyecto de diseño." : "Contact Valentina Massó to discuss your design project.");

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const body = new URLSearchParams();
    for (const name of ["firstName", "lastName", "email", "message", "website"]) {
      body.set(name, String(fields.get(name) ?? ""));
    }
    const payload = body.toString();
    if (attempt.current?.payload !== payload) {
      attempt.current = { payload, id: globalThis.crypto?.randomUUID?.() ?? "" };
    }
    if (attempt.current.id) body.set("submissionId", attempt.current.id);
    body.set("language", language);
    inFlight.current = true;
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
        signal: controller.signal,
        redirect: "error",
      });
      if (response.ok) {
        const result: unknown = await response.json();
        if (typeof result !== "object" || result === null || !("ok" in result) || result.ok !== true) {
          setStatus("uncertain");
          return;
        }
        form.reset();
        attempt.current = null;
        setStatus("sent");
      } else if (response.status === 429) {
        setStatus("limited");
      } else if (response.status === 403 || (response.status === 503 && (await response.json().catch(() => null))?.code === "blocked")) {
        setStatus("blocked");
      } else if ([400, 413, 415].includes(response.status)) {
        setStatus("invalid");
      } else if (response.status >= 500 && response.status !== 503) {
        setStatus("uncertain");
      } else {
        setStatus("unavailable");
      }
    } catch {
      setStatus("uncertain");
    } finally {
      window.clearTimeout(timeout);
      inFlight.current = false;
    }
  }

  const feedback = {
    idle: "",
    sending: es ? "Enviando mensaje…" : "Sending message…",
    sent: es ? "Mensaje enviado. ¡Gracias por escribir!" : "Message sent. Thanks for getting in touch!",
    invalid: es ? "Revisá los datos del formulario e intentá de nuevo." : "Check the form details and try again.",
    blocked: es ? "No pudimos verificar el envío. Tus datos siguen acá: reintentá o escribinos por email." : "We could not verify the submission. Your details are still here: retry or contact us by email.",
    limited: es ? "Hubo demasiados intentos. Esperá unos minutos y volvé a enviar." : "Too many attempts. Wait a few minutes and try again.",
    uncertain: es ? "No pudimos confirmar el envío. Tus datos siguen acá para que puedas reintentar." : "We could not confirm delivery. Your details are still here so you can retry.",
    unavailable: es ? "El envío está temporalmente fuera de servicio. Reintentá más tarde o escribinos por correo." : "Sending is temporarily unavailable. Try again later or contact us by email.",
  }[status];

  return <main className={common.page}>
    <SiteNavigation categoryPage contactPage language={language} onLanguageChange={toggleLanguage} />
    <section className={s.contact} aria-labelledby="contact-heading">
      <h1 id="contact-heading"><RevealText>{es ? "Hablemos." : "Contact me."}</RevealText></h1>
      <div className={s.columns}>
        <aside {...details}>
          <a className={s.mail} href={`mailto:${email}`}>{email}</a>
          <p>Buenos Aires, Argentina</p>
          <nav aria-label={es ? "Redes sociales" : "Social links"}>
            <a href="https://www.instagram.com/_vm.diseno_/" target="_blank" rel="noreferrer">Instagram <DiagonalArrow /></a>
            <a href="https://www.behance.net/valentinamasso1" target="_blank" rel="noreferrer">Behance <DiagonalArrow /></a>
            <a href="https://www.linkedin.com/in/valentina-masso/" target="_blank" rel="noreferrer">LinkedIn <DiagonalArrow /></a>
          </nav>
        </aside>
        <form {...contactForm} action="/api/contact" method="post" onSubmit={submitMessage} aria-busy={sending}>
          <input type="hidden" name="language" value={language} />
          <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <fieldset className={s.nameFields}><legend>{es ? "Nombre" : "Name"}</legend>
            <label>{es ? "Nombre" : "First name"}<input name="firstName" autoComplete="given-name" required maxLength={80} readOnly={sending} /></label>
            <label>{es ? "Apellido" : "Last name"}<input name="lastName" autoComplete="family-name" maxLength={80} readOnly={sending} /></label>
          </fieldset>
          <label>{es ? "Correo electrónico" : "Email"}<input name="email" type="email" autoComplete="email" required maxLength={254} readOnly={sending} /></label>
          <label className={s.messageField}>{es ? "Mensaje" : "Message"}<textarea name="message" rows={4} required maxLength={2000} readOnly={sending} /></label>
          <div className={s.formAction}><button type="submit" disabled={sending}>{sending ? (es ? "ENVIANDO…" : "SENDING…") : (es ? "ENVIAR" : "SEND")}</button></div>
          <div role="status" aria-live="polite" aria-atomic="true" hidden={status === "idle"}>{feedback}</div>
          <noscript><p>{es ? "Para contactarnos, escribí a " : "To contact us, email "}<a href={`mailto:${email}`}>{email}</a>.</p></noscript>
        </form>
      </div>
    </section>
  </main>;
}
