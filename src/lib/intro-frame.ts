import { cubicBezier } from "framer-motion";
import type { getIntroTiming } from "./portfolio-intro";

export const BOOT_LINES = ["> booting portfolio...", "> loading stack: React · TypeScript · n8n", "> ready."];
export const INTRO_ROLES = ["Full-Stack Developer", "AI & Automation", "Based in Yangon"];
type Timing = ReturnType<typeof getIntroTiming>;
const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** One pure sampler for every visual, all driven by the master clock. */
export function createIntroSampler(t: Timing) {
  const enter = cubicBezier(...t.easing.entrance);
  const large = cubicBezier(...t.easing.large);
  const phase = (ms: number, delay: number, duration: number) => clamp((ms - delay) / duration);
  return (ms: number) => {
    const boot = phase(ms, t.boot.delay, t.boot.duration);
    const reveal = phase(ms, t.reveal.delay, t.reveal.duration);
    const dot = phase(ms, t.dot.delay, t.dot.duration);
    const roleTime = Math.max(0, ms - t.roles.delay);
    const roleIndex = Math.min(INTRO_ROLES.length - 1, Math.floor(roleTime / t.roles.step));
    const roleSlide = enter(phase(roleTime, roleIndex * t.roles.step, t.roles.slideDuration));
    return {
      line: enter(phase(ms, t.spark.delay, t.spark.duration)),
      grid: enter(phase(ms, t.spark.delay, t.spark.duration)) * .16,
      cursor: ms >= t.spark.cursorDelay && ms < t.panels.delay && Math.floor((ms - t.spark.cursorDelay) / t.spark.cursorBlink) % 2 === 0 ? 1 : 0,
      bootLines: BOOT_LINES.map((text, i) => text.slice(0, Math.floor(phase(ms, t.boot.delay + i * t.boot.lineStagger, t.boot.lineDuration) * text.length))),
      bootOpacity: enter(phase(ms, t.boot.delay, t.boot.lineDuration)) * (1 - enter(phase(ms, t.name.delay, t.name.letterDuration))),
      count: Math.round(boot * 100),
      progressOpacity: enter(phase(ms, t.boot.delay, t.boot.lineDuration)) * (1 - large(reveal)),
      progress: boot,
      panels: Array.from({ length: 5 }, (_, i) => ({
        rise: enter(phase(ms, t.panels.delay + i * t.panels.stagger, t.panels.duration)),
        drift: ms >= t.roles.delay ? Math.sin(phase(ms, t.roles.delay, t.reveal.delay - t.roles.delay) * Math.PI) * 6 * (i % 2 ? -1 : 1) : 0,
      })),
      letters: Array.from("Ye Thiha", (_, i) => enter(phase(ms, t.name.delay + i * t.name.letterStagger, t.name.letterDuration))),
      dotOpacity: dot > 0 ? 1 : 0,
      dotY: dot < .6 ? -50 * (1 - enter(dot / .6)) : -8 * Math.sin((dot - .6) / .4 * Math.PI),
      roleOffset: roleIndex === 0 ? 0 : roleIndex - 1 + roleSlide,
      roleOpacity: enter(phase(ms, t.roles.delay, t.roles.slideDuration)),
      reveal: large(reveal),
      handoff: ms >= t.reveal.delay,
    };
  };
}
