import { useRef } from "react";
import { flushSync } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const reduced = useReducedMotion();
  const busy = useRef(false);
  const dark = resolvedTheme === "dark";

  const toggle = async (button: HTMLButtonElement) => {
    if (busy.current) return;
    const next = dark ? "light" : "dark";
    const apply = () => flushSync(() => setTheme(next));
    const root = document.documentElement;
    const doc = document as TransitionDocument;
    if (reduced) { apply(); return; }
    if (!doc.startViewTransition) {
      root.classList.add("theme-crossfade");
      apply();
      window.setTimeout(() => root.classList.remove("theme-crossfade"), 200);
      return;
    }
    busy.current = true;
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    try {
      const transition = doc.startViewTransition(apply);
      await transition.ready;
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] }, { duration: 450, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" });
      await transition.finished;
    } catch {
      // A hidden tab or unsupported pseudo-element can skip the animation.
      apply();
    } finally { busy.current = false; }
  };

  return <button type="button" role="switch" aria-checked={dark} aria-label="Toggle dark mode" className="theme-switch" data-dark={dark} onClick={(event) => void toggle(event.currentTarget)}>
    <Moon size={14} className="theme-switch__moon" aria-hidden="true" />
    <Sun size={14} className="theme-switch__sun" aria-hidden="true" />
    <motion.span className="theme-switch__thumb" aria-hidden="true" initial={false} animate={{ x: dark ? 0 : 28 }} transition={reduced ? { duration: 0 } : { type: "spring", duration: .25, bounce: .12 }} />
  </button>;
}
