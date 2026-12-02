import { useState, type ReactNode } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/Layout";
import ScrollProgress from "@/components/ScrollProgress";
import AboutStory from "@/components/AboutStory";
import AboutTimeline from "@/components/AboutTimeline";
import { about, aboutPerson } from "@/data/about";
import "@/styles/about.css";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .08 }} transition={{ duration: reduced ? .15 : .55 }}>
    <motion.div initial={{ opacity: reduced ? 1 : .75, y: reduced ? 0 : 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .08 }} transition={{ duration: reduced ? .15 : .55 }}>{children}</motion.div>
  </motion.div>;
}

export default function About() {
  const [photoFailed, setPhotoFailed] = useState(false);
  return <Layout>
    <Helmet>
      <title>{about.seo.title}</title><meta name="description" content={about.seo.description} /><meta name="author" content={about.name} />
      <link rel="canonical" href={about.seo.url} />
      <meta property="og:title" content={about.seo.title} /><meta property="og:description" content={about.seo.description} />
      <meta property="og:url" content={about.seo.url} /><meta property="og:type" content="profile" />
      <meta property="profile:first_name" content="Ye" /><meta property="profile:last_name" content="Thiha" />
      <meta name="twitter:title" content={about.seo.title} /><meta name="twitter:description" content={about.seo.description} />
      <script type="application/ld+json">{JSON.stringify(aboutPerson).replace(/</g, "\\u003c")}</script>
    </Helmet>
    <ScrollProgress />
    <article className="about-page">
      <header className="about-page__header"><span className="chapter-pill">{about.prologue}</span><h1 className="brush-heading">{about.heading}</h1></header>
      <Reveal className="about-hero">
        <div className="about-hero__row">
          <figure className="about-portrait">
            {about.portrait.src && !photoFailed ? <img src={about.portrait.src} srcSet={about.portrait.srcSet} sizes="(max-width: 600px) 285px, 420px" width={about.portrait.width} height={about.portrait.height} style={{ objectPosition: about.portrait.objectPosition }} alt={about.portrait.alt} loading="eager" decoding="async" onError={() => setPhotoFailed(true)} /> : <div className="about-portrait__placeholder"><span aria-hidden="true">YT</span><p>{about.portrait.placeholder}</p></div>}
            <span className="about-portrait__overlay" aria-hidden="true" />
            <figcaption>{about.name}</figcaption>
          </figure>
          <div className="about-hero__copy"><h2>{about.name}</h2><p className="about-identity">{about.identity}</p><div className="about-story-copy">{about.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="project-detail__actions"><a className="project-action project-action--primary" href={about.actions.resume} download="Ye-Thiha-Resume.pdf"><Download size={16} />{about.actions.resumeLabel}</a><Link className="project-action" to={about.actions.contact}>{about.actions.contactLabel}</Link></div></div>
        </div>
      </Reveal>
      <section className="about-story-section" aria-labelledby="about-story-heading"><Reveal><div className="about-section-heading"><h2 id="about-story-heading">{about.storyHeading}</h2><p>{about.storyIntro}</p></div><AboutStory /></Reveal></section>
      <section className="about-timeline-section" aria-labelledby="about-timeline-heading"><Reveal><h2 className="about-label" id="about-timeline-heading">{about.timelineHeading}</h2><AboutTimeline /></Reveal></section>
      <Reveal><footer className="about-closing"><Link to="/projects">{about.nextChapter}<ArrowUpRight aria-hidden="true" /></Link><span className="chapter-pill">{about.availability}</span></footer></Reveal>
    </article>
  </Layout>;
}
