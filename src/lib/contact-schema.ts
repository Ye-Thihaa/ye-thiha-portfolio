import { z } from "zod";
import { services } from "../data/services";

const requiredText = (label: string, max = 200) => z.string().trim().min(1, `${label} is required.`).max(max, `${label} is too long.`);
const optionalText = (max = 200) => z.string().trim().max(max).default("");
const shared = {
  name: requiredText("Name", 120),
  email: z.string().trim().max(254).email("Enter a valid email address."),
  project: optionalText(120),
  website: optionalText(200),
  turnstileToken: z.string().max(2048).default(""),
  requestId: z.string().uuid(),
};
export const contactSchema = z.discriminatedUnion("type", [
  z.object({ ...shared, type: z.literal("project"), service: z.string().refine((slug) => services.some((service) => service.slug === slug), "Choose a service."), budget: optionalText(), timeline: optionalText(), description: requiredText("Description", 5000).min(20, "Tell me a little more (at least 20 characters).") }),
  z.object({ ...shared, type: z.literal("job"), company: requiredText("Company"), role: requiredText("Role"), postingLink: z.union([z.literal(""), z.string().url("Enter a valid posting URL.").refine((value) => /^https?:\/\//i.test(value), "Use an http or https URL.")]).default(""), message: requiredText("Message", 5000).min(20, "Tell me a little more (at least 20 characters).") }),
]);
export type ContactSubmission = z.infer<typeof contactSchema>;

export function inquiryPrefill(search: string) {
  const params = new URLSearchParams(search);
  const service = params.get("service") || "";
  return { type: params.get("type") === "job" ? "job" as const : "project" as const, service: services.some((offer) => offer.slug === service) ? service : "", project: (params.get("project") || "").slice(0, 120) };
}
