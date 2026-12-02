import { Link } from "react-router-dom";
import type { ServiceOffer } from "@/data/services";
import { projects } from "@/data/projects";

export default function ServiceDetails({ offer }: { offer: ServiceOffer }) {
  return <div className="offer-details">
    <p>{offer.description}</p>
    <div><h4>Who it's for</h4><p>{offer.audience}</p></div>
    <div><h4>Deliverables</h4><ul>{offer.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div>
    <div><h4>Typical timeline</h4><p>{offer.timeline}</p></div>
    <div><h4>Tech used</h4><div className="offer-tags">{offer.tech.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
    <div><h4>Related projects</h4>{offer.projectSlugs.length > 0 && <div className="offer-related">{offer.projectSlugs.map((slug) => { const project = projects.find((item) => item.slug === slug); return project && <Link key={slug} to={`/projects#project=${slug}`}><span className="chapter-pill">Chapter {project.chapter}</span>{project.title}</Link>; })}</div>}{offer.projectNote && <p>{offer.projectNote}</p>}</div>
    <Link className="project-action project-action--primary" to={`/contact?type=project&service=${offer.slug}`}>Get a quote</Link>
  </div>;
}
