import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { projects } from "@/data/projects";
import type {} from "@/lib/portfolio-intro";
import "@/styles/intro.css";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PortfolioIntro() {
  const location = useLocation();
  const initialRoute = useRef(location.key);
  const [active, setActive] = useState(() => window.__portfolioIntro?.active === true);
  const [elapsed] = useState(() => window.__portfolioIntro ? Math.max(0, performance.now() - window.__portfolioIntro.startedAt) / 1000 : 0);
  const [posters] = useState(() => projects.slice(0, window.matchMedia("(max-width: 540px)").matches ? 3 : 5));

  useLayoutEffect(() => {
    const controller = window.__portfolioIntro;
    if (!active || !controller?.active) { setActive(false); return; }
    controller.attach();
    if (performance.now() - controller.startedAt >= 1550) controller.reveal();
    const ended = () => setActive(false);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motionChanged = () => { if (media.matches) controller.finish("reduced-motion"); };
    window.addEventListener("portfolio:intro-end", ended);
    media.addEventListener("change", motionChanged);
    motionChanged();
    const preloads = posters.map((project) => {
      const link = document.createElement("link");
      link.rel = "preload"; link.as = "image"; link.href = project.posterImage;
      link.setAttribute("fetchpriority", "low");
      document.head.append(link);
      return link;
    });
    return () => {
      window.removeEventListener("portfolio:intro-end", ended);
      media.removeEventListener("change", motionChanged);
      preloads.forEach((link) => link.remove());
    };
  }, [active, posters]);

  useEffect(() => {
    if (location.pathname !== "/" || location.key !== initialRoute.current) window.__portfolioIntro?.finish("navigation");
  }, [location.key, location.pathname]);

  const target = document.getElementById("portfolio-intro-art");
  if (!active || !target) return null;
  return createPortal(<>
    <motion.div className="intro-curtain intro-curtain--top" initial={{ y: "0%" }} animate={{ y: "-101%" }} transition={{ delay: 1.55 - elapsed, duration: .65, ease }} />
    <motion.div className="intro-curtain intro-curtain--bottom" initial={{ y: "0%" }} animate={{ y: "101%" }} transition={{ delay: 1.55 - elapsed, duration: .65, ease }} />
    <motion.div className="intro-composition" initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0] }} transition={{ delay: -elapsed, duration: 2.05, times: [0, .8, 1], ease }}>
      <span className="intro-chapter chapter-pill">Chapter 0</span>
      <motion.div className="intro-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: -elapsed, duration: .45, ease }} />
      <div className="intro-posters">{posters.map((project, index) => <motion.div className="intro-poster" key={project.slug} initial={{ y: "110vh", opacity: 0, scale: .96 }} animate={{ y: 0, opacity: .5, scale: 1 }} transition={{ delay: .2 + index * .08 - elapsed, duration: .65, ease }}><img src={project.posterImage} alt="" width={600} height={1500} decoding="async" /></motion.div>)}</div>
      <div className="intro-wordmark"><motion.div initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ delay: .65 - elapsed, duration: .5, ease }}><p>Ye Thiha<span>.</span></p></motion.div><motion.p className="intro-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 - elapsed, duration: .4 }}>Full-Stack Developer · AI &amp; Automation</motion.p></div>
    </motion.div>
  </>, target);
}
