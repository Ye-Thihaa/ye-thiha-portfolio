import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import Layout from "@/components/Layout";
import ContactForm from "@/components/ContactForm";
import PageMetadata from "@/components/PageMetadata";
import { site } from "@/data/site";
import { about } from "@/data/about";
import { contactCopy } from "@/data/contact";
import "@/styles/services-contact.css";

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState("");
  const bookingUrl = import.meta.env.VITE_BOOKING_URL || contactCopy.bookingUrl;
  const validBooking = typeof bookingUrl === "string" && /^https:\/\//.test(bookingUrl);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopyStatus("Email copied."); }
    catch { setCopyStatus("Copy is unavailable. Select the email text or open the email link."); }
  };
  return <Layout><PageMetadata title="Contact" description="Contact Ye Thiha in Yangon about a project, freelance work, or an internship opportunity. Share your requirements or connect directly by email." path="/contact" image="/og-contact.png" />
    <article className="editorial-page contact-page"><header className="editorial-header"><span className="chapter-pill">Start a conversation</span><h1>Contact</h1><p>{contactCopy.intro}</p></header>
      <div className="contact-layout"><ContactForm /><aside className="contact-sidebar" aria-label="Other ways to connect"><span className="chapter-pill">Direct line</span><h2>Ye Thiha</h2><div className="contact-email"><a href={`mailto:${site.email}`}><Mail size={16} />{site.email}</a><button type="button" className="icon-button" aria-label="Copy email address" onClick={() => void copyEmail()}>{copyStatus === "Email copied." ? <Check size={17} /> : <Copy size={17} />}</button></div><p role="status" aria-live="polite" className="copy-status">{copyStatus}</p><div className="contact-socials"><a href={site.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a><a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn</a></div><dl><div><dt>Timezone</dt><dd>{contactCopy.timezone}</dd></div><div><dt>Response time</dt><dd>{contactCopy.responseTime}</dd></div></dl><span className="chapter-pill contact-availability">{about.availability}</span><div className="contact-booking"><h3>Prefer a conversation?</h3>{validBooking ? <a className="project-action" href={bookingUrl} target="_blank" rel="noreferrer">Book a 20-minute call</a> : <><button type="button" className="project-action" disabled>Book a 20-minute call</button><p className="editorial-note">{contactCopy.bookingNote}</p></>}</div></aside></div>
    </article>
  </Layout>;
}
