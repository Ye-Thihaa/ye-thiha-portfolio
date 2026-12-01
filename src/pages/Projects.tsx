import { Helmet } from "react-helmet-async";
import Layout from "@/components/Layout";
import ScrollProgress from "@/components/ScrollProgress";
import ProjectExplorer from "@/components/ProjectExplorer";
import { projects } from "@/data/projects";

export default function Projects() {
  return <Layout>
    <Helmet><title>Projects | Ye Thiha</title><meta name="description" content="Selected software projects by Ye Thiha, including SwarmLens distributed systems and DevHabit Code City analytics." /><link rel="canonical" href="https://ysurf.online/projects" /></Helmet>
    <ScrollProgress />
    <section className="projects-page"><div className="projects-page__header"><p className="eyebrow">Selected work / 2024—2026</p><h1>Projects</h1><p className="projects-page__lede">Systems, interfaces, and experiments built to make complicated things easier to see.</p></div><ProjectExplorer projects={projects} /></section>
  </Layout>;
}
