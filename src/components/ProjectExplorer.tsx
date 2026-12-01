import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Github, Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ProjectData, ProjectTab } from "@/data/projects";
import StripGallery from "@/components/StripGallery";

interface ProjectExplorerProps { projects: ProjectData[]; initialSlug?: string; }
const tabs: ProjectTab[] = ["Overview", "Architecture", "Results", "Stack"];

const ProjectPoster = ({ project, expanded, onSelect }: { project: ProjectData; expanded: boolean; onSelect: () => void }) => (
  <motion.button type="button" layout layoutId={`poster-${project.slug}`} aria-label={`${expanded ? "Selected" : "Open"} ${project.title}`} aria-pressed={expanded} onClick={onSelect} className={`project-poster project-poster--${project.posterTone} ${expanded ? "project-poster--expanded" : ""}`}>
    <img src={project.posterImage} alt={project.posterAlt} width="600" height="1500" loading="lazy" />
    <span className="project-poster__shade" /><span className="project-poster__index">{String(project.chapter).padStart(2, "0")}</span>
  </motion.button>
);

const Diagram = () => {
  const [leaderKilled, setLeaderKilled] = useState(false);
  return <div className="swarm-diagram" aria-label="Three node SwarmLens replication diagram">
    <div className={`swarm-diagram__line swarm-diagram__line--one ${leaderKilled ? "is-muted" : ""}`} /><div className="swarm-diagram__line swarm-diagram__line--two" /><div className="swarm-diagram__line swarm-diagram__line--three" />
    {["Node A", "Node B", "Node C"].map((node, index) => { const isLeader = index === 0 && !leaderKilled; return <div key={node} className={`swarm-node swarm-node--${index + 1} ${isLeader ? "is-leader" : ""} ${index === 0 && leaderKilled ? "is-killed" : ""}`}><span>{node}</span>{isLeader && <small>leader</small>}</div>; })}
    <button type="button" className="swarm-diagram__action" onClick={() => setLeaderKilled((current) => !current)}>{leaderKilled ? "Restore leader" : "Kill the leader"}</button>
    <p className="swarm-diagram__status" aria-live="polite">{leaderKilled ? "Raft re-election started · Node B can take over" : "Leader elected · gossip replication active"}</p>
  </div>;
};

const DetailExtras = ({ project }: { project: ProjectData }) => {
  if (project.slug === "swarm-lens") return <div className="detail-extra-grid"><Diagram /><div className="quorum-card"><p className="eyebrow">Partition read</p><div className="quorum-row"><span>R=1</span><strong>9 / 30 fresh</strong><em>stale reads possible</em></div><div className="quorum-row quorum-row--active"><span>R=2</span><strong>20 / 20 fresh</strong><em>quorum holds</em></div><div className="how-list"><p className="eyebrow">How we know it works</p><p><Check size={14} /> Burst upload convergence measured.</p><p><Check size={14} /> Re-election timing captured.</p><p><Check size={14} /> Partition freshness compared.</p></div></div></div>;
  if (project.slug === "devhabit") return <div className="detail-extra-grid"><div className="live-preview"><div className="live-preview__bar"><span /><span /><span /><small>live preview</small></div><iframe title="DevHabit live preview" src={project.livePreview} loading="lazy" /></div><div className="roadmap-card"><p className="eyebrow">Team / 5 builders</p>{project.team?.map((member) => <a key={member.name} href={member.github.startsWith("http") ? member.github : undefined} className="team-link" target={member.github.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><Github size={14} />{member.name}<ArrowUpRight size={12} /></a>)}<p className="eyebrow roadmap-label">Roadmap</p>{project.roadmap?.map((item) => <p className="roadmap-item" key={item}>{item}</p>)}</div></div>;
  return null;
};

const ProjectDetail = ({ project, onClose, onNavigate }: { project: ProjectData; onClose: () => void; onNavigate: (direction: number) => void }) => {
  const [activeTab, setActiveTab] = useState<ProjectTab>("Overview");
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement; closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const dialog = document.querySelector<HTMLElement>("[data-project-dialog]"); if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex='-1'])")); if (!focusable.length) return;
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", handleKeyDown); return () => { document.removeEventListener("keydown", handleKeyDown); previousFocus.current?.focus(); };
  }, [onClose]);
  return <motion.div data-project-dialog role="dialog" aria-modal="true" aria-labelledby="project-detail-title" className="project-detail" initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduceMotion ? 0 : 10 }} transition={{ duration: reduceMotion ? 0.18 : 0.45, ease: "easeOut" }}>
    <div className="project-detail__toolbar"><button type="button" className="icon-button" ref={closeRef} onClick={onClose} aria-label="Close project detail"><X size={18} /></button><div className="project-detail__nav"><button type="button" className="icon-button" onClick={() => onNavigate(-1)} aria-label="Previous project"><ChevronLeft size={18} /></button><button type="button" className="icon-button" onClick={() => onNavigate(1)} aria-label="Next project"><ChevronRight size={18} /></button></div></div>
    <div className="project-detail__content"><div className="project-detail__intro"><p className="eyebrow">Chapter {project.chapter} / {project.category}</p><h2 id="project-detail-title">{project.title}</h2><p className="project-detail__summary">{project.summary}</p><p className="project-detail__role"><span>My role</span>{project.role}</p><p className="project-detail__context">{project.context}</p><div className="project-detail__actions">{project.links.filter((link) => link.href !== "#").map((link) => <a key={link.label} className="project-action project-action--primary" href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>{link.label === "GitHub" ? <Github size={15} /> : <ArrowUpRight size={15} />}{link.label}</a>)}<a className="project-action" href={`/projects/${project.slug}`}><Maximize2 size={15} />Open full case study</a><a className="project-action" href="/appointment">Contact me about a similar project</a></div></div><div className="project-detail__poster"><ProjectPoster project={project} expanded onSelect={() => undefined} /><p>{project.screenshotNote}</p></div></div>
    <div className="project-detail__tabs" role="tablist" aria-label={`${project.title} details`}>{tabs.map((tab) => <button type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? "is-active" : ""} key={tab} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div><div className="project-detail__body" role="tabpanel"><p>{project.tabs[activeTab]}</p>{activeTab === "Results" && project.metrics.length > 0 && <div className="metric-grid">{project.metrics.map((metric) => <div className="metric" key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>}</div><DetailExtras project={project} />
  </motion.div>;
};

export default function ProjectExplorer({ projects, initialSlug }: ProjectExplorerProps) {
  const reduceMotion = useReducedMotion();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => {
    const hashSlug = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("project");
    const slug = initialSlug || hashSlug;
    return slug && projects.some((project) => project.slug === slug) ? slug : null;
  });
  const selected = projects.find((project) => project.slug === selectedSlug);
  useEffect(() => { const handleHash = () => { const slug = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("project"); setSelectedSlug(slug && projects.some((project) => project.slug === slug) ? slug : null); }; window.addEventListener("hashchange", handleHash); return () => window.removeEventListener("hashchange", handleHash); }, [projects]);
  useEffect(() => { if (selectedSlug) window.history.replaceState(null, "", `${window.location.pathname}#project=${selectedSlug}`); else if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search); }, [selectedSlug]);
  const openProject = (project: ProjectData) => setSelectedSlug(project.slug);
  const closeProject = () => setSelectedSlug(null);
  const navigateProject = (direction: number) => { if (!selected) return; const currentIndex = projects.findIndex((project) => project.slug === selected.slug); setSelectedSlug(projects[(currentIndex + direction + projects.length) % projects.length].slug); };
  return <div className="project-explorer"><StripGallery items={projects} label="Project chapters" selectedSlug={selectedSlug} onSelect={openProject} renderPoster={(project, expanded) => <ProjectPoster project={project} expanded={expanded} onSelect={() => openProject(project)} />} renderCaption={(project) => <><span className="chapter-pill">Chapter {project.chapter}</span><h3>{project.title}</h3><p>{project.category}</p></>} /><AnimatePresence mode="wait">{selected && <ProjectDetail project={selected} onClose={closeProject} onNavigate={navigateProject} />}</AnimatePresence>{!selected && <motion.p className="project-hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduceMotion ? 0 : 0.35 }}>Select a chapter to open the case study <span>↗</span></motion.p>}</div>;
}
