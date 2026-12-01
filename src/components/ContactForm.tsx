import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { contactSchema, inquiryPrefill } from "@/lib/contact-schema";
import { services } from "@/data/services";
import { contactCopy } from "@/data/contact";
import { site } from "@/data/site";
import Turnstile from "./Turnstile";

const initialFields = { name: "", email: "", service: "", budget: "", timeline: "", description: "", company: "", role: "", postingLink: "", message: "", project: "", website: "" };
type FieldName = keyof typeof initialFields;
type Errors = Partial<Record<FieldName, string>>;

export default function ContactForm() {
  const { search } = useLocation();
  const prefill = inquiryPrefill(search);
  const [type, setType] = useState<"project" | "job">(prefill.type);
  const [fields, setFields] = useState({ ...initialFields, service: prefill.service, project: prefill.project });
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const [config, setConfig] = useState<{ ready: boolean; turnstileSiteKey: string } | null>(null);
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const form = useRef<HTMLFormElement>(null);
  const submissionKey = useRef(crypto.randomUUID());
  const sending = useRef(false);
  useEffect(() => {
    const values = inquiryPrefill(search);
    setType(values.type); setFields((current) => ({ ...current, service: values.service, project: values.project })); setErrors({}); setStatus("");
  }, [search]);
  useEffect(() => {
    const abort = new AbortController();
    fetch("/api/contact", { signal: abort.signal }).then((response) => { if (!response.ok) throw new Error(); return response.json(); }).then((data) => setConfig({ ready: data.ready === true, turnstileSiteKey: typeof data.turnstileSiteKey === "string" ? data.turnstileSiteKey : "" })).catch(() => { if (!abort.signal.aborted) setConfig({ ready: false, turnstileSiteKey: "" }); });
    return () => abort.abort();
  }, []);
  const payload = () => ({ ...fields, type, requestId: submissionKey.current, turnstileToken: token });
  const change = (name: FieldName, value: string) => {
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus(""); setSuccess(false); submissionKey.current = crypto.randomUUID();
  };
  const validateField = (name: FieldName) => {
    const result = contactSchema.safeParse(payload());
    const issue = result.success ? undefined : result.error.issues.find((entry) => entry.path[0] === name);
    setErrors((current) => ({ ...current, [name]: issue?.message }));
  };
  const switchType = (next: "project" | "job") => { setType(next); setErrors({}); setStatus(""); setSuccess(false); submissionKey.current = crypto.randomUUID(); };

  const submit = async (event: FormEvent) => {
    event.preventDefault(); if (sending.current) return;
    const validation = contactSchema.safeParse(payload());
    if (!validation.success) {
      const next: Errors = {};
      validation.error.issues.forEach((issue) => { const name = issue.path[0] as FieldName; if (!next[name]) next[name] = issue.message; });
      setErrors(next); setStatus("Please check the highlighted fields."); setSuccess(false);
      form.current?.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus(); return;
    }
    if (config?.turnstileSiteKey && !token) { setStatus("Complete the spam check before sending."); return; }
    sending.current = true; setPending(true); setSuccess(false); setStatus("Sending your message…");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(validation.data), signal: AbortSignal.timeout(18000) });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error(typeof result.error === "string" ? result.error : "Your message could not be sent. Please email me directly.");
      setSuccess(true); setStatus(contactCopy.success);
      setFields({ ...initialFields, service: fields.service, project: fields.project }); setErrors({}); submissionKey.current = crypto.randomUUID();
    } catch (error) { setStatus(error instanceof Error && error.name !== "TimeoutError" ? error.message : "Delivery timed out. Please try again or email me directly."); }
    finally { sending.current = false; setPending(false); setToken(""); setResetKey((current) => current + 1); }
  };

  const field = (name: FieldName, label: string, options: { type?: string; required?: boolean; multiline?: boolean; hint?: string; autocomplete?: string } = {}) => <div className={`inquiry-field ${options.multiline ? "inquiry-field--wide" : ""}`}>
    <label htmlFor={`inquiry-${name}`}>{label}{options.required ? " *" : ""}</label>
    {options.multiline ? <textarea id={`inquiry-${name}`} name={name} rows={6} maxLength={5000} value={fields[name]} aria-required={options.required} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `error-${name}` : undefined} onChange={(event) => change(name, event.target.value)} onBlur={() => validateField(name)} /> : <input id={`inquiry-${name}`} name={name} type={options.type || "text"} autoComplete={options.autocomplete} maxLength={name === "email" ? 254 : 200} value={fields[name]} aria-required={options.required} aria-invalid={Boolean(errors[name])} aria-describedby={[errors[name] ? `error-${name}` : "", options.hint ? `hint-${name}` : ""].filter(Boolean).join(" ") || undefined} onChange={(event) => change(name, event.target.value)} onBlur={() => validateField(name)} />}
    {options.hint && <p className="field-hint" id={`hint-${name}`}>{options.hint}</p>}{errors[name] && <p className="field-error" id={`error-${name}`}>{errors[name]}</p>}
  </div>;

  return <div className="inquiry-panel"><div className="inquiry-types" role="group" aria-label="Inquiry type"><button type="button" aria-pressed={type === "project"} onClick={() => switchType("project")} disabled={pending}>Project inquiry</button><button type="button" aria-pressed={type === "job"} onClick={() => switchType("job")} disabled={pending}>Job opportunity</button></div>
    <div className="inquiry-notice"><span>{config?.ready === false ? "The form is temporarily unavailable." : "Prefer to start with an email?"}</span><a href={`mailto:${site.email}`}>Email me directly</a></div>
    <form ref={form} onSubmit={submit} noValidate aria-label={type === "project" ? "Project inquiry" : "Job opportunity"} aria-busy={pending}>
      <p className="field-hint">Fields marked * are required.</p>
      <fieldset disabled={pending}><legend className="sr-only">{type === "project" ? "Project details" : "Job details"}</legend><div className="inquiry-fields">
        {field("name", "Name", { required: true, autocomplete: "name" })}{field("email", "Email", { required: true, type: "email", autocomplete: "email" })}
        {type === "project" ? <><div className="inquiry-field"><label htmlFor="inquiry-service">Service *</label><select id="inquiry-service" name="service" value={fields.service} aria-required="true" aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "error-service" : undefined} onChange={(event) => change("service", event.target.value)} onBlur={() => validateField("service")}><option value="">Choose a service</option>{services.map((offer) => <option key={offer.slug} value={offer.slug}>{offer.title}</option>)}</select>{errors.service && <p className="field-error" id="error-service">{errors.service}</p>}</div>{field("budget", "Budget range", { hint: "Optional — share your range and currency, if known." })}{field("timeline", "Timeline", { hint: "Optional — share a target date or timeframe." })}{field("description", "Description", { required: true, multiline: true })}</> : <>{field("company", "Company", { required: true, autocomplete: "organization" })}{field("role", "Role", { required: true })}{field("postingLink", "Posting link", { type: "url", hint: "Optional — an http or https link." })}{field("message", "Message", { required: true, multiline: true })}</>}
        {fields.project && field("project", "Related project", { hint: "Prefilled from your link; you can edit this." })}
      </div><div className="inquiry-honeypot" aria-hidden="true"><label htmlFor="inquiry-website">Leave this field empty</label><input id="inquiry-website" name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={(event) => change("website", event.target.value)} /></div></fieldset>
      <div className="inquiry-spam">{config?.turnstileSiteKey && <Turnstile siteKey={config.turnstileSiteKey} resetKey={resetKey} onToken={setToken} onError={() => setStatus("The spam check could not load. Please try again or email me directly.")} />}</div>
      <button className="project-action project-action--primary inquiry-submit" type="submit" disabled={pending}>{pending ? "Sending…" : "Send inquiry"}</button>
      <p className={`inquiry-status ${success ? "is-success" : ""}`} role="status" aria-live="polite" aria-atomic="true">{status}</p>
    </form>
  </div>;
}
