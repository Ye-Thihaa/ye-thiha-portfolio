import { useId, useState } from "react";
import { about } from "@/data/about";

export default function AboutTimeline() {
  const [active, setActive] = useState<string | null>(null);
  const id = useId();
  return <div className="about-timeline" aria-label={about.timelineHeading} role="group">
    {about.milestones.map((milestone) => <div className="about-timeline__stop" key={milestone.id} onMouseEnter={() => setActive(milestone.id)} onMouseLeave={() => setActive(null)}>
      <button type="button" className="about-timeline__trigger" aria-expanded={active === milestone.id} aria-controls={`${id}-${milestone.id}`} onClick={() => setActive(milestone.id)} onFocus={() => setActive(milestone.id)} onBlur={(event) => { if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node)) setActive(null); }} onKeyDown={(event) => { if (event.key === "Escape") setActive(null); }}>
        <span className="about-timeline__dot" aria-hidden="true" /><span className="about-timeline__period">{milestone.period}</span><strong>{milestone.label}</strong>
      </button>
      <div id={`${id}-${milestone.id}`} className="about-timeline__detail" hidden={active !== milestone.id}>{milestone.detail}</div>
    </div>)}
  </div>;
}
