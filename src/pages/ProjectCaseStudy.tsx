import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";

export default function ProjectCaseStudy() {
  const { slug } = useParams(); const project = getProject(slug);
  if (!project) return <Layout><section className="projects-page"><h1>Project not found</h1><Link to="/projects">Back to projects</Link></section></Layout>;
  return <Layout><Helmet><title>{project.title} | Projects | Ye Thiha</title><meta name="description" content={project.summary} /><meta property="og:title" content={`${project.title} | Ye Thiha`} /><meta property="og:description" content={project.summary} /><meta property="og:image" content={`${site.url}${project.posterImage}`} /><meta name="twitter:title" content={`${project.title} | Ye Thiha`} /><meta name="twitter:description" content={project.summary} /><link rel="canonical" href={`${site.url}/projects/${project.slug}`} /></Helmet>
    <article className="case-study-page"><Link to="/projects" className="back-link"><ArrowLeft size={15} /> Back to projects</Link>
      <div className="case-study-hero"><motion.img layoutId={`poster-${project.slug}`} src={project.posterImage} alt={project.posterAlt} width="600" height="1500" /><div><p className="eyebrow">Chapter {project.chapter} / {project.category}</p><h1>{project.title}</h1><p>{project.summary}</p><p className="project-detail__context">{project.context}</p><div className="project-detail__actions">{project.links.filter((link) => link.href !== "#").map((link) => <a key={link.label} className="project-action project-action--primary" href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>{link.label.startsWith("GitHub") ? <Github size={15} /> : <ArrowUpRight size={15} />}{link.label}</a>)}</div></div></div>
      <div className="case-study-grid"><article>{(["Overview", "Architecture", "Results"] as const).map((tab) => <section key={tab}><h2 className="eyebrow">{tab}</h2><p>{project.tabs[tab]}</p></section>)}{project.roadmap && <section><h2 className="eyebrow">Next steps</h2>{project.roadmap.map((item) => <p key={item}>{item}</p>)}</section>}</article><aside><p className="eyebrow">Role</p><p>{project.role}</p><p className="eyebrow">Stack</p><div className="stack-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>{project.team && <><p className="eyebrow">Team</p>{project.team.map((member) => <a className="team-link" key={member.github} href={member.github} target="_blank" rel="noreferrer"><Github size={15} />{member.name}</a>)}</>}</aside></div>
    </article></Layout>;
}
