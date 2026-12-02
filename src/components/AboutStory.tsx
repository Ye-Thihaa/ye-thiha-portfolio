import { useState } from "react";
import { Link } from "react-router-dom";
import { about, type AboutChapter } from "@/data/about";
import StripGallery from "@/components/StripGallery";

export default function AboutStory() {
  const [selected, setSelected] = useState<string | null>(null);
  const renderDetail = (chapter: AboutChapter) => <>
    {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    {chapter.skillGroups?.map((group) => <div className="about-skill-group" key={group.area}>
      <h4>{group.area}</h4>
      <div className="about-skill-tags">{group.skills.map((skill) => skill.projects.length ? <details key={skill.name}>
        <summary>{skill.name}<span aria-hidden="true"> +</span></summary>
        <ul>{skill.projects.map((project) => <li key={project.slug}><Link to={`/projects#project=${project.slug}`}>{project.title}</Link></li>)}</ul>
      </details> : skill.href ? <Link className="about-skill-link" key={skill.name} to={skill.href}>{skill.name}</Link> : <span key={skill.name}>{skill.name}</span>)}</div>
      {group.note && <p>{group.note}</p>}
    </div>)}
  </>;

  return <StripGallery items={about.chapters} label={about.storyHeading} selectedSlug={selected}
    onSelect={(chapter) => setSelected(chapter.slug)} onClose={() => setSelected(null)} closeLabel={about.closeLabel}
    className="about-story-gallery" renderDetail={renderDetail}
    renderPoster={(chapter, isSelected) => <button type="button" className={`project-poster about-story-poster about-story-poster--${chapter.slug}`} aria-label={`Open ${chapter.title}`} aria-expanded={isSelected} onClick={() => setSelected(isSelected ? null : chapter.slug)}>
      <span className="about-story-poster__grain" aria-hidden="true" />
      <span className="project-poster__index">{String(chapter.chapter).padStart(2, "0")}</span>
      <span className="about-story-poster__motif" aria-hidden="true">{chapter.motif}</span>
      <span className="about-story-poster__label">{chapter.label}</span>
    </button>}
    renderCaption={(chapter) => <><span className="chapter-pill">{about.prologue} {chapter.chapter}</span><h3>{chapter.title}</h3><p>{chapter.category}</p></>} />;
}
