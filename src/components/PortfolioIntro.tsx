import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { animate, AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { BOOT_LINES, createIntroSampler, INTRO_ROLES } from "@/lib/intro-frame";
import type {} from "@/lib/portfolio-intro";
import "@/styles/intro.css";

// INTRO_TIMING + SPEED: src/lib/portfolio-intro.ts. No image assets are used.
export default function PortfolioIntro() {
  const timing = window.__portfolioIntroTiming;
  const location = useLocation();
  const initialRoute = useRef(location.key);
  const [active, setActive] = useState(() => window.__portfolioIntro?.active === true);
  const [handoff, setHandoff] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const cutout = useRef<SVGPathElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const clipId = `intro-cutout-${useId().replace(/:/g, "")}`;

  useLayoutEffect(() => {
    const controller = window.__portfolioIntro;
    const art = scene.current;
    if (!active || !controller?.active || !timing || !art) { setActive(false); return; }
    controller.attach(); controller.claimTimeline();
    const ended = () => setActive(false);
    window.addEventListener("portfolio:intro-end", ended);
    const sample = createIntroSampler(timing);
    const line = art.querySelector<HTMLElement>(".intro-line")!;
    const grid = art.querySelector<HTMLElement>(".intro-grid")!;
    const cursor = art.querySelector<HTMLElement>(".intro-cursor")!;
    const terminal = art.querySelector<HTMLElement>(".intro-terminal")!;
    const terminalLines = Array.from(terminal.querySelectorAll("p"));
    const panels = Array.from(art.querySelectorAll<HTMLElement>(".intro-panel"));
    const letters = Array.from(art.querySelectorAll<HTMLElement>(".intro-letter"));
    const roles = art.querySelector<HTMLElement>(".intro-role-window")!;
    const roleTrack = art.querySelector<HTMLElement>(".intro-role-track")!;
    const count = document.getElementById("portfolio-intro-count");
    const progress = document.getElementById("portfolio-intro-progress");
    const progressLabel = count?.parentElement;
    let origin: { x: number; y: number } | null = null;
    let handedOff = false;
    let lastCount = -1;
    const renderFrame = (ms: number) => {
      if (!controller.active) return;
      const f = sample(ms);
      const width = window.innerWidth, height = window.innerHeight;
      line.style.transform = `scaleX(${f.line})`;
      grid.style.opacity = String(f.grid);
      cursor.style.opacity = String(f.cursor);
      terminal.style.opacity = String(f.bootOpacity);
      terminalLines.forEach((el, i) => { if (el.textContent !== f.bootLines[i]) el.textContent = f.bootLines[i]; });
      panels.forEach((el, i) => { el.style.transform = `translate3d(0,${(1 - f.panels[i].rise) * height + f.panels[i].drift}px,0)`; });
      letters.forEach((el, i) => { el.style.clipPath = `inset(0 ${(1 - f.letters[i]) * 100}% 0 0)`; });
      if (dot.current) { dot.current.style.opacity = String(f.dotOpacity); dot.current.style.transform = `translateY(${f.dotY}px)`; }
      if (count && lastCount !== f.count) { count.textContent = `${f.count} / 100`; lastCount = f.count; }
      if (progressLabel) progressLabel.style.opacity = String(f.progressOpacity);
      if (progress) { progress.style.transform = `scaleX(${f.progress})`; progress.style.opacity = String(f.progressOpacity); }
      roles.style.opacity = String(f.roleOpacity);
      roleTrack.style.transform = `translateY(${-f.roleOffset * 100 / INTRO_ROLES.length}%)`;
      if (f.handoff && !origin && dot.current) {
        const bounds = dot.current.getBoundingClientRect();
        origin = { x: (bounds.left + bounds.width / 2) / width, y: (bounds.top + bounds.height / 2) / height };
      }
      const x = (origin?.x ?? .5) * width, y = (origin?.y ?? .5) * height;
      const radius = f.reveal * Math.max(Math.hypot(x, y), Math.hypot(width - x, y), Math.hypot(x, height - y), Math.hypot(width - x, height - y)) + (f.reveal ? 2 : 0);
      // An inverse circular clip cuts the overlay, never the real page beneath it.
      const outer = `M0 0H${width}V${height}H0Z`;
      const hole = radius > 0 ? ` M${x - radius} ${y}a${radius} ${radius} 0 1 0 ${radius * 2} 0a${radius} ${radius} 0 1 0 ${-radius * 2} 0Z` : "";
      cutout.current?.setAttribute("d", outer + hole);
      document.documentElement.style.setProperty("--intro-nav-opacity", String(f.reveal));
      if (f.handoff && !handedOff) { handedOff = true; controller.reveal(); setHandoff(true); }
    };
    const elapsed = Math.max(0, performance.now() - controller.startedAt);
    const end = timing.reveal.delay + timing.reveal.duration;
    renderFrame(elapsed);
    // The only authored animation clock. Every visual samples this same value.
    const timeline = animate(elapsed, end, { duration: Math.max(0, end - elapsed) / 1000, ease: "linear", onUpdate: renderFrame, onComplete: () => controller.finish() });
    return () => { timeline.stop(); window.removeEventListener("portfolio:intro-end", ended); };
  }, [active, timing]);

  useEffect(() => {
    if (location.pathname !== "/" || location.key !== initialRoute.current) window.__portfolioIntro?.finish("navigation");
  }, [location.key, location.pathname]);

  const target = document.getElementById("portfolio-intro-art");
  if (!active || !target || !timing) return null;
  return createPortal(<>
    <svg className="intro-clip-defs" width="0" height="0" aria-hidden="true"><defs><clipPath id={clipId} clipPathUnits="userSpaceOnUse"><path ref={cutout} clipRule="evenodd" /></clipPath></defs></svg>
    <div className="intro-scene" ref={scene} style={{ clipPath: `url(#${clipId})` }}>
      <div className="intro-grid" /><span className="intro-chapter chapter-pill">Chapter 0</span>
      <div className="intro-line" /><span className="intro-cursor">_</span>
      <div className="intro-terminal">{BOOT_LINES.map((text) => <p key={text} />)}</div>
      <div className="intro-panels">{Array.from({ length: 5 }, (_, i) => <div className="intro-panel" key={i} />)}</div>
      <div className="intro-wordmark">
        <AnimatePresence initial={false}>{!handoff && <motion.div className="intro-name" layout="position" layoutId="portfolio-name" exit={{ opacity: 0 }} transition={{ duration: timing.reveal.duration / 1000, ease: timing.easing.large }}>
          {Array.from("Ye Thiha", (letter, i) => <span className="intro-letter" key={i}>{letter}</span>)}<span className="intro-dot" ref={dot} />
        </motion.div>}</AnimatePresence>
        <div className="intro-role-window"><div className="intro-role-track">{INTRO_ROLES.map((role) => <p key={role}>{role}</p>)}</div></div>
      </div>
    </div>
  </>, target);
}
