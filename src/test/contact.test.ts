// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { handleContact } from "../../server/contact";
import { contactSchema, inquiryPrefill } from "@/lib/contact-schema";
import { services } from "@/data/services";

const valid = { type: "project", name: "Test Visitor", email: "visitor@example.com", service: "chatbot-automation", description: "A project inquiry for a workflow integration.", requestId: "3c89e1a5-e1f6-4ead-9645-b498bdc38ed0" };
const env = { RESEND_API_KEY: "test-key", CONTACT_FROM: "Portfolio <sender@example.com>", CONTACT_TO: "owner@example.com" };
const request = (body: unknown, origin = "https://ysurf.online") => new Request("https://ysurf.online/api/contact", { method: "POST", headers: { "Content-Type": "application/json", Origin: origin }, body: JSON.stringify(body) });

describe("contact delivery boundary", () => {
  it.each(services)("prefills and accepts the shared $slug service", (service) => {
    const prefill = inquiryPrefill(`?type=project&service=${service.slug}`);
    expect(prefill.service).toBe(service.slug);
    expect(contactSchema.safeParse({ ...valid, service: prefill.service }).success).toBe(true);
  });
  it("validates on the server and rejects unexpected origins without contacting a provider", async () => {
    const send = vi.fn();
    expect((await handleContact(request({ ...valid, email: "invalid" }), env, send)).status).toBe(400);
    expect((await handleContact(request(valid, "https://other.example"), env, send)).status).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });
  it("never reports real delivery success when configuration is missing or the provider fails", async () => {
    const send = vi.fn(async () => Response.json({ error: "provider unavailable" }, { status: 503 }));
    expect((await handleContact(request(valid), {}, send)).status).toBe(503);
    expect(send).not.toHaveBeenCalled();
    expect((await handleContact(request(valid), env, send)).status).toBe(502);
  });
  it("notifies the server-controlled recipient, uses reply-to, and passes an idempotency key", async () => {
    const send = vi.fn(async (_url: RequestInfo | URL, _options?: RequestInit) => Response.json({ id: "test-message-id" }));
    const result = await handleContact(request({ ...valid, to: "attacker@example.com" }), env, send);
    expect(await result.json()).toEqual({ ok: true });
    const options = send.mock.calls[0][1] as RequestInit;
    expect(JSON.parse(options.body as string)).toMatchObject({ to: ["owner@example.com"], reply_to: "visitor@example.com" });
    expect(options.headers).toMatchObject({ "Idempotency-Key": valid.requestId });
  });
  it("silently discards honeypot submissions and rejects failed Turnstile verification", async () => {
    const send = vi.fn(async () => Response.json({ success: false }));
    await handleContact(request({ ...valid, website: "spam.example" }), env, send);
    expect(send).not.toHaveBeenCalled();
    const result = await handleContact(request({ ...valid, turnstileToken: "test-token" }), { ...env, VITE_TURNSTILE_SITE_KEY: "test-site", TURNSTILE_SECRET_KEY: "test-secret" }, send);
    expect(result.status).toBe(400);
    expect(send).toHaveBeenCalledTimes(1);
  });
  it("prefills supported query values and validates the job branch independently", () => {
    expect(inquiryPrefill("?type=project&service=chatbot-automation&project=SwarmLens")).toEqual({ type: "project", service: "chatbot-automation", project: "SwarmLens" });
    expect(inquiryPrefill("?type=unknown&service=unknown").service).toBe("");
    const job = { ...valid, type: "job", company: "Example team", role: "Software intern", message: "We would like to discuss an internship opportunity.", postingLink: "https://example.com/role" };
    expect(contactSchema.safeParse(job).success).toBe(true);
    expect(contactSchema.safeParse({ ...job, postingLink: "javascript:alert(1)" }).success).toBe(false);
  });
});
