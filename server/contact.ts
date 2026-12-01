import { contactSchema } from "../src/lib/contact-schema";

export interface ContactEnvironment { RESEND_API_KEY?: string; CONTACT_FROM?: string; CONTACT_TO?: string; CONTACT_ALLOWED_ORIGIN?: string; TURNSTILE_SECRET_KEY?: string; VITE_TURNSTILE_SITE_KEY?: string; }
export function readContactEnvironment(source: Record<string, string | undefined>): ContactEnvironment {
  return { RESEND_API_KEY: source.RESEND_API_KEY, CONTACT_FROM: source.CONTACT_FROM, CONTACT_TO: source.CONTACT_TO, CONTACT_ALLOWED_ORIGIN: source.CONTACT_ALLOWED_ORIGIN, TURNSTILE_SECRET_KEY: source.TURNSTILE_SECRET_KEY, VITE_TURNSTILE_SITE_KEY: source.VITE_TURNSTILE_SITE_KEY };
}
const json = (body: object, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function handleContact(request: Request, env: ContactEnvironment, send: typeof fetch = fetch): Promise<Response> {
  const configured = Boolean(env.RESEND_API_KEY && env.CONTACT_FROM);
  const challengeConfigured = Boolean(env.VITE_TURNSTILE_SITE_KEY) === Boolean(env.TURNSTILE_SECRET_KEY);
  if (request.method === "GET") return json({ ready: configured && challengeConfigured, turnstileSiteKey: env.VITE_TURNSTILE_SITE_KEY || "" });
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "GET, POST" } });
  const origin = request.headers.get("origin");
  const allowed = (env.CONTACT_ALLOWED_ORIGIN || new URL(request.url).origin).split(",").map((value) => value.trim());
  if (origin && !allowed.includes(origin)) return json({ error: "This request origin is not allowed." }, 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return json({ error: "Use a JSON request." }, 415);
  let raw: unknown;
  try {
    const text = await request.text();
    if (new TextEncoder().encode(text).length > 20000) return json({ error: "Message is too large." }, 413);
    raw = JSON.parse(text);
  } catch { return json({ error: "Invalid request." }, 400); }
  const validation = contactSchema.safeParse(raw);
  if (!validation.success) return json({ error: "Please check the highlighted fields.", errors: validation.error.flatten().fieldErrors }, 400);
  const data = validation.data;
  if (data.website) return json({ ok: true });
  if (!configured || !challengeConfigured) return json({ error: "The form is temporarily unavailable. Please use the direct email link." }, 503);
  try {
    if (env.TURNSTILE_SECRET_KEY) {
      if (!data.turnstileToken) return json({ error: "Complete the spam check and try again." }, 400);
      const verification = await send("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: data.turnstileToken }), signal: AbortSignal.timeout(10000) });
      const result = await verification.json() as { success?: boolean; hostname?: string; action?: string };
      if (!verification.ok || !result.success || result.action !== "contact" || !allowed.some((value) => new URL(value).hostname === result.hostname)) return json({ error: "The spam check expired or failed. Please try again." }, 400);
    }
    const lines = [`Inquiry: ${data.type}`, `Name: ${data.name}`, `Email: ${data.email}`, `Related project: ${data.project || "Not specified"}`];
    if (data.type === "project") lines.push(`Service: ${data.service}`, `Budget: ${data.budget || "Not specified"}`, `Timeline: ${data.timeline || "Not specified"}`, "", data.description);
    else lines.push(`Company: ${data.company}`, `Role: ${data.role}`, `Posting: ${data.postingLink || "Not supplied"}`, "", data.message);
    const delivery = await send("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": data.requestId }, body: JSON.stringify({ from: env.CONTACT_FROM, to: [env.CONTACT_TO || "yethihaahtun@gmail.com"], reply_to: data.email, subject: data.type === "project" ? "Portfolio: project inquiry" : "Portfolio: job opportunity", text: lines.join("\n") }), signal: AbortSignal.timeout(12000) });
    const result = await delivery.json() as { id?: string };
    if (!delivery.ok || !result.id) return json({ error: "Your message could not be sent. Please try again or email me directly." }, 502);
    return json({ ok: true });
  } catch { return json({ error: "Delivery is taking longer than expected. Please try again or email me directly." }, 502); }
}
