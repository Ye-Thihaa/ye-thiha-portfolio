import { Link } from "react-router-dom";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import StripGallery from "@/components/StripGallery";
import TypewriterText from "@/components/TypeWriterText";
import ScrollProgress from "@/components/ScrollProgress";
import IntroHeroName from "@/components/IntroHeroName";
import { projects } from "@/data/projects";
import { about, aboutPerson } from "@/data/about";
import { home, site } from "@/data/site";
import { services } from "@/data/services";
const heroBg = "/hero-bg.webp";
import "@/styles/home.css";

export default function Index() {
  const skills = about.chapters.find((chapter) => chapter.slug === "skills")?.skillGroups || [];
  return <Layout><Helmet>
    <title>{site.title}</title><meta name="description" content={site.description} /><meta name="author" content={site.name} />
    <link rel="canonical" href={`${site.url}/`} /><meta property="og:title" content={site.title} /><meta property="og:description" content={site.description} /><meta property="og:url" content={`${site.url}/`} /><meta property="og:type" content="website" /><meta property="og:image" content={`${site.url}/og-ye-thiha.png`} /><meta property="og:image:alt" content="Ye Thiha — Full-Stack Developer · AI & Automation · Yangon" /><meta name="twitter:title" content={site.title} /><meta name="twitter:description" content={site.description} /><meta name="twitter:image" content={`${site.url}/og-ye-thiha.png`} />
    <script type="application/ld+json">{JSON.stringify(aboutPerson).replace(/</g, "\\u003c")}</script>
  </Helmet><ScrollProgress /><div className="home-page">
    <section className="home-hero" aria-labelledby="home-title"><div className="home-hero__background" style={{ backgroundImage: `url(${heroBg})` }} aria-hidden="true" /><div className="home-container home-hero__content">
      <div className="home-status chapter-pill"><span aria-hidden="true" />{about.availability}</div>
      <IntroHeroName name={site.name} />
      <p className="home-hero__typing"><TypewriterText text={home.typing} /></p>
      <Reveal delay={.1}><p className="home-hero__tagline">{home.tagline}</p><div className="home-actions"><Link className="project-action project-action--primary" to="/projects">View Projects</Link><Link className="project-action" to="/contact">Hire Me</Link><a className="home-text-link" href={about.actions.resume} download="Ye-Thiha-Resume.pdf"><Download size={16} />Resume</a></div></Reveal>
    </div></section>
    <section className="home-container home-proof" aria-label="At a glance">{home.proof.map((stat, i) => <Reveal key={stat.label} delay={i * .07}><div><strong>{stat.value}</strong><span>{stat.label}</span></div></Reveal>)}</section>
    <section className="home-container home-section" aria-labelledby="home-projects"><Reveal><div className="home-section__heading"><div><span className="chapter-pill">Selected work</span><h2 className="home-brush" id="home-projects">Projects</h2></div><Link className="home-text-link" to="/projects">View all projects<ArrowUpRight size={16} /></Link></div></Reveal>
      <StripGallery items={projects} label="Featured project chapters" selectedSlug={null} onSelect={() => undefined} className="home-gallery" renderPoster={(project) => <Link className="project-poster" to={`/projects#project=${project.slug}`} aria-label={`Open ${project.title} case study, chapter ${String(project.chapter).padStart(2, "0")}`}><img src={project.posterImage} alt={project.posterAlt} width={600} height={1500} loading="lazy" decoding="async" /><span className="project-poster__shade" /><span className="project-poster__index">{String(project.chapter).padStart(2, "0")}</span></Link>} renderCaption={(project) => <><span className="chapter-pill">Chapter {project.chapter}</span><h3>{project.title}</h3><p>{project.category}</p></>} />
    </section>
    <section className="home-container home-section home-tech" aria-labelledby="home-tech"><Reveal><h2 className="home-brush" id="home-tech">Tech Stack</h2></Reveal><div className="home-tech__groups">{skills.map((group, index) => <Reveal key={group.area} delay={index * .06}><h3>{group.area}</h3><div className="home-tags">{group.skills.map((skill) => skill.projects.length || skill.href ? <Link key={skill.name} to={skill.projects.length ? `/projects#project=${skill.projects[0].slug}` : skill.href!}>{skill.name}</Link> : <span key={skill.name}>{skill.name}</span>)}</div>{group.note && <p className="home-todo">{group.note}</p>}</Reveal>)}</div></section>
    <section className="home-container home-section" aria-labelledby="home-services"><Reveal><h2 className="home-brush" id="home-services">What I do</h2></Reveal><div className="home-services">{services.map((service, i) => <Reveal key={service.slug} delay={i * .08}><article><h3>{service.title}</h3><p>{service.description}</p><Link className="home-text-link" to={`/services#${service.slug}`} aria-label={`Learn more about ${service.title}`}>Learn more<span className="sr-only"> about {service.title}</span><ArrowUpRight size={16} /></Link></article></Reveal>)}</div></section>
    <section className="home-container home-section" aria-labelledby="home-about"><Reveal><div className="home-prologue"><div className="home-portrait">{about.portrait.src ? <img src={about.portrait.src} srcSet={about.portrait.srcSet} sizes="280px" width={about.portrait.width} height={about.portrait.height} style={{ objectPosition: about.portrait.objectPosition }} alt={about.portrait.alt} loading="lazy" decoding="async" /> : <><span aria-hidden="true">YT</span><small>{about.portrait.placeholder}</small></>}</div><div><span className="chapter-pill">Prologue</span><h2 className="home-brush" id="home-about">The person behind the projects.</h2>{home.prologue.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<Link className="home-text-link" to="/about">Read my story<ArrowUpRight size={16} /></Link></div></div></Reveal></section>
    <section className="home-container home-section home-closing" aria-labelledby="home-contact"><Reveal><span className="chapter-pill">Your next chapter</span><h2 className="home-brush" id="home-contact">{home.closing}</h2><div className="home-actions"><Link className="project-action project-action--primary" to="/contact">Book a Consultation</Link><a className="home-text-link" href={`mailto:${site.email}`}><Mail size={16} />{site.email}</a></div></Reveal></section>
  </div></Layout>;
}
