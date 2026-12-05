import { afterEach, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { handleContact } from "../lib/contact";

const origin = "https://valmagraphic.com";
const inquiry = {
  firstName: "María",
  lastName: "Pérez",
  email: "visitor@example.com",
  message: "Consulta sobre un proyecto de diseño.",
  language: "es",
  website: "",
};
const submissionId = "d7fedd0d-862d-4462-b37b-4b09b70519a4";
const previousKey = process.env.RESEND_API_KEY;
const previousDomain = process.env.RESEND_EMAIL_DOMAIN;
const previousVercelEnv = process.env.VERCEL_ENV;
const originalFetch = globalThis.fetch;
let deliveries: Request[];
let verifyBot: () => Promise<unknown>;

function mockResend(reply: () => Response) {
  globalThis.fetch = async (input, options) => {
    deliveries.push(new Request(input, options));
    return reply();
  };
}

beforeEach(() => {
  process.env.RESEND_API_KEY = "local-test-key";
  process.env.RESEND_EMAIL_DOMAIN = "valmagraphic.com";
  deliveries = [];
  verifyBot = async () => ({ isBot: false });
  mockResend(() => Response.json({ id: "cc1b9744-3540-44f4-b04a-e0978ff44b15" }));
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (previousKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = previousKey;
  if (previousDomain === undefined) delete process.env.RESEND_EMAIL_DOMAIN;
  else process.env.RESEND_EMAIL_DOMAIN = previousDomain;
  if (previousVercelEnv === undefined) delete process.env.VERCEL_ENV;
  else process.env.VERCEL_ENV = previousVercelEnv;
});

function submit(fields: Record<string, string> = {}, headers: Record<string, string> = {}) {
  return handleContact(new Request(origin + "/api/contact", {
    method: "POST",
    headers: { origin, accept: "application/json", ...headers },
    body: new URLSearchParams({ ...inquiry, ...fields }),
  }), verifyBot);
}

test("routes a plain-text inquiry to Valentina and replies to the visitor", async () => {
  process.env.VERCEL_ENV = "production";
  verifyBot = async () => ({ isBot: false });
  const response = await submit({ submissionId, lastName: "" });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, code: "sent" });
  assert.equal(deliveries.length, 1);
  const [request] = deliveries;
  assert.equal(request.url, "https://api.resend.com/emails");
  assert.equal(request.method, "POST");
  const mail = await request.json();
  assert.match(mail.from, /web@valmagraphic\.com/);
  assert.deepEqual([mail.to].flat(), ["vm.valentinamasso@gmail.com"]);
  assert.equal(mail.reply_to, inquiry.email);
  assert.ok(mail.text.includes(inquiry.message));
  assert.equal(mail.html, undefined);
});

test("BotID returns 403 for a detected bot and makes no Resend calls", async () => {
  verifyBot = async () => ({ isBot: true });
  const blocked = await submit({ submissionId });
  assert.equal(blocked.status, 403);
  assert.deepEqual(await blocked.json(), { ok: false, code: "blocked" });
  assert.equal(deliveries.length, 0);
});

test("BotID returns 503 after a verification exception and makes no Resend calls", async () => {
  verifyBot = async () => { throw new Error("BotID unavailable"); };
  const failed = await submit({ submissionId });
  assert.equal(failed.status, 503);
  assert.deepEqual(await failed.json(), { ok: false, code: "blocked" });
  assert.equal(deliveries.length, 0);
});

test("BotID verdict without isBot returns 503 and makes no Resend calls", async () => {
  verifyBot = async () => ({});
  const response = await submit({ submissionId, website: "" });
  assert.deepEqual(
    { status: response.status, body: await response.json(), resendCalls: deliveries.length },
    { status: 503, body: { ok: false, code: "blocked" }, resendCalls: 0 },
  );
});

for (const [description, verdict] of [
  ["a null verdict", null],
  ["a falsy non-boolean isBot", { isBot: 0 }],
  ["a truthy non-boolean isBot", { isBot: "false" }],
] as const) {
  test(`BotID returns 503 for ${description} and makes no Resend calls`, async () => {
    verifyBot = async () => verdict;
    const response = await submit({ submissionId });
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { ok: false, code: "blocked" });
    assert.equal(deliveries.length, 0);
  });
}

test("Preview isolates only the recipient and keeps sender and Reply-To", async () => {
  process.env.VERCEL_ENV = "preview";
  assert.equal((await submit({ submissionId })).status, 200);
  assert.equal(deliveries.length, 1);
  const mail = await deliveries[0].json();
  assert.deepEqual(mail.to, ["delivered@resend.dev"]);
  assert.match(mail.from, /web@valmagraphic\.com/);
  assert.equal(mail.reply_to, inquiry.email);
});

test("retries reuse the provider key for the same submission, including native forms", async () => {
  await submit({ submissionId });
  await submit({ submissionId });
  await submit();
  await submit();
  await submit({ message: "Otra consulta." });
  const keys = deliveries.map((request) => request.headers.get("idempotency-key"));
  assert.equal(keys.length, 5);
  assert.ok(keys.every(Boolean));
  assert.equal(keys[0], keys[1]);
  assert.equal(keys[2], keys[3]);
  assert.notEqual(keys[3], keys[4]);
});

test("native feedback is localized, links back and excludes submitted data", async () => {
  for (const language of ["es", "en"]) {
    for (const message of [inquiry.message, " "]) {
      const response = await submit({ language, message }, { accept: "text/html" });
      assert.equal(response.status, message.trim() ? 200 : 400);
      assert.match(response.headers.get("content-type") ?? "", /text\/html/);
      const html = await response.text();
      assert.ok(html.includes(`lang="${language}"`));
      assert.ok(html.includes('href="/contacto"'));
      assert.ok(!html.includes(inquiry.email));
      assert.ok(!html.includes(inquiry.message));
    }
  }
});

test("rejects invalid or oversized submissions before delivery", async () => {
  const invalidFields: Record<string, string>[] = [
    { firstName: " " }, { lastName: "a".repeat(81) },
    { email: "invalid" }, { message: "a".repeat(2001) },
  ];
  for (const fields of invalidFields) {
    assert.equal((await submit(fields)).status, 400);
  }
  assert.equal((await submit({}, { origin: "https://example.org" })).status, 403);
  assert.equal((await submit({}, { "content-type": "text/plain" })).status, 415);
  assert.equal((await submit({ message: "x".repeat(128 * 1024) })).status, 413);
  assert.equal((await submit({ website: "example.org" })).status, 200);
  assert.equal(deliveries.length, 0);
});

test("accepts a valid maximum length message even after URL encoding", async () => {
  assert.equal((await submit({ message: "界".repeat(2000) })).status, 200);
  assert.equal((await submit({ message: "a\r\n".repeat(999) + "ab" })).status, 200);
  assert.equal(deliveries.length, 2);
});

test("accepts the browser's public origin behind the Next reverse proxy", async () => {
  const response = await handleContact(new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: { host: "valmagraphic.com", origin, "x-forwarded-proto": "https", accept: "application/json" },
    body: new URLSearchParams(inquiry),
  }), verifyBot);
  assert.equal(response.status, 200);
  assert.equal(deliveries.length, 1);
});

test("missing credentials and provider failures never acknowledge delivery", async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await submit()).status, 503);
  assert.equal(deliveries.length, 0);
  process.env.RESEND_API_KEY = "local-test-key";
  const failures: [() => Response, number][] = [
    [() => new Response(null, { status: 429 }), 429],
    [() => new Response(null, { status: 401 }), 503],
    [() => Response.json({}), 504],
    [() => { throw new DOMException("Timed out", "TimeoutError"); }, 504],
  ];
  for (const [reply, expectedStatus] of failures) {
    mockResend(reply);
    const response = await submit();
    assert.equal(response.status, expectedStatus);
    assert.equal((await response.json()).ok, false);
  }
});
