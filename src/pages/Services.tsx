import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { X, Mail } from "lucide-react";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import StripGallery from "@/components/StripGallery";
import ServiceDetails from "@/components/ServiceDetails";
import PageMetadata from "@/components/PageMetadata";
import { services, servicePage } from "@/data/services";
import { site } from "@/data/site";
import "@/styles/services-contact.css";

export default function Services() {
  const location = useLocation();
  const navigate = useNavigate();
  const selected = services.find((item) => `#${item.slug}` === location.hash)?.slug ?? null;
  const setSelected = (slug: string | null) => navigate({ pathname: location.pathname, search: location.search, hash: slug ? `#${slug}` : "" }, { replace: true, preventScrollReset: true });
  const [mobile, setMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  const sheet = useRef<HTMLDialogElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const previousSelection = useRef<string | null>(null);
  const offer = services.find((item) => item.slug === selected);
  const sheetOpen = mobile && Boolean(offer);
  useEffect(() => {
    const previous = previousSelection.current;
    previousSelection.current = selected;
    if (previous && !selected) {
      const frame = requestAnimationFrame(() => gallery.current?.querySelector<HTMLButtonElement>(`[data-service-slug="${previous}"]`)?.focus({ preventScroll: true }));
      return () => cancelAnimationFrame(frame);
    }
    if (selected && !mobile) gallery.current?.scrollIntoView({ block: "start" });
  }, [selected, mobile]);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!sheetOpen) return;
    sheet.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = sheet.current;
    return () => { dialog?.close(); document.body.style.overflow = previous; };
  }, [sheetOpen]);

  return <Layout><PageMetadata title="Services" description={servicePage.description} path="/services" image="/og-services.png" />
    <article className="editorial-page services-page">
      <header className="editorial-header"><span className="chapter-pill">Work together</span><h1>Services</h1><p>{servicePage.intro}</p><p className="editorial-note">{servicePage.note}</p></header>
      <section aria-labelledby="service-offers-heading"><h2 id="service-offers-heading" className="sr-only">Service offers</h2><div ref={gallery}><StripGallery items={services} label="Service offers" selectedSlug={mobile ? null : selected} onSelect={(item) => setSelected(item.slug)} onClose={() => setSelected(null)} closeLabel="Close service details" className="service-gallery" renderDetail={mobile ? undefined : (item) => <ServiceDetails offer={item} />}
        renderPoster={(item, expanded) => <button data-service-slug={item.slug} className={`project-poster service-poster service-poster--${item.chapter}`} type="button" aria-label={`Open ${item.title}, service ${item.chapter} · 0${item.chapter} · ${item.category}`} aria-expanded={mobile ? selected === item.slug : expanded} aria-haspopup={mobile ? "dialog" : undefined} onClick={() => setSelected(expanded ? null : item.slug)}><span className="service-poster__number" aria-hidden="true">0{item.chapter}</span><span className="service-poster__motif" aria-hidden="true">{item.motif}</span><span className="service-poster__label">{item.category}</span></button>}
        renderCaption={(item) => <><span className="chapter-pill">Service {item.chapter}</span><h3>{item.title}</h3><p>{item.category}</p></>} /></div></section>
      <dialog ref={sheet} className="service-sheet" aria-labelledby="service-sheet-title" onCancel={(event) => { event.preventDefault(); setSelected(null); }}><div className="service-sheet__header"><span className="chapter-pill">Service {offer?.chapter}</span><button className="icon-button" type="button" autoFocus aria-label="Close service details" onClick={() => setSelected(null)}><X size={20} /></button></div><h2 id="service-sheet-title">{offer?.title}</h2><h3 className="sr-only">Offer details</h3>{offer && <ServiceDetails offer={offer} />}</dialog>
      <section className="editorial-section" aria-labelledby="process-heading"><Reveal><h2 id="process-heading" className="editorial-brush">The process</h2><ol className="process-rail">{servicePage.process.map((step) => <li key={step.title}><span aria-hidden="true" /><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol></Reveal></section>
      <section className="editorial-section" aria-labelledby="faq-heading"><Reveal><h2 id="faq-heading" className="editorial-brush">A few questions</h2><div className="service-faq">{servicePage.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></Reveal></section>
      <section className="editorial-closing"><Reveal><h2 className="editorial-brush">Let's build something exceptional.</h2><div className="editorial-actions"><Link className="project-action project-action--primary" to="/contact?type=project">Get a quote</Link><a href={`mailto:${site.email}`}><Mail size={16} />{site.email}</a></div></Reveal></section>
    </article>
  </Layout>;
}
