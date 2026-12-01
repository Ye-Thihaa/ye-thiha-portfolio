import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { getProject } from "@/data/projects";

export default function ProjectCaseStudy() {
  const { slug } = useParams(); const project = getProject(slug);
  if (!project) return <Layout><section className="projects-page"><h1>Project not found</h1><Link to="/projects">Back to projects</Link></section></Layout>;
  return <Layout><Helmet><title>{project.title} | Projects | Ye Thiha</title><meta name="description" content={project.summary} /><meta property="og:title" content={`${project.title} | Ye Thiha`} /><meta property="og:description" content={project.summary} /><meta property="og:image" content={`https://ysurf.online${project.posterImage}`} /><link rel="canonical" href={`https://ysurf.online/projects/${project.slug}`} /></Helmet><main className="case-study-page"><Link to="/projects" className="back-link"><ArrowLeft size={15} /> Back to projects</Link><div className="case-study-hero"><motion.img layoutId={`poster-${project.slug}`} src={project.posterImage} alt={project.posterAlt} width="600" height="1500" /><div><p className="eyebrow">Chapter {project.chapter} / {project.category}</p><h1>{project.title}</h1><p>{project.summary}</p><div className="project-detail__actions">{project.links.filter((link) => link.href !== "#").map((link) => <a key={link.label} className="project-action project-action--primary" href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>{link.label === "GitHub" ? <Github size={15} /> : <ArrowUpRight size={15} />}{link.label}</a>)}</div></div></div><div className="case-study-grid"><article><p className="eyebrow">Overview</p><p>{project.tabs.Overview}</p><p>{project.tabs.Architecture}</p></article><aside><p className="eyebrow">Role</p><p>{project.role}</p><p className="eyebrow">Stack</p><div className="stack-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></aside></div></main></Layout>;
}
