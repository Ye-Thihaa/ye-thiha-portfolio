import { useLayoutEffect, useState } from "react";
import { motion } from "framer-motion";
import type {} from "@/lib/portfolio-intro";

/** The actual, always-rendered H1 is the shared-element destination. */
export default function IntroHeroName({ name }: { name: string }) {
  const [joined, setJoined] = useState(false);
  useLayoutEffect(() => {
    const update = () => setJoined(window.__portfolioIntro?.revealing === true);
    window.addEventListener("portfolio:intro-reveal", update);
    window.addEventListener("portfolio:intro-end", update);
    update();
    return () => { window.removeEventListener("portfolio:intro-reveal", update); window.removeEventListener("portfolio:intro-end", update); };
  }, []);
  const t = window.__portfolioIntroTiming;
  return <motion.h1 key={joined ? "handoff" : "hero"} id="home-title" layout={joined ? "position" : undefined} layoutId={joined ? "portfolio-name" : undefined} transition={{ layout: { duration: t ? t.reveal.duration / 1000 : 0, ease: t?.easing.large } }}>{name}<span aria-hidden="true">.</span></motion.h1>;
}
