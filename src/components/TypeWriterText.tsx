import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function TypewriterText({ text, delay = 300, speed = 30, className = "" }: { text: string; delay?: number; speed?: number; className?: string }) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (reduced) return;
    setCount(0);
    let interval: ReturnType<typeof setInterval> | undefined;
    const timer = setTimeout(() => {
      let index = 0;
      interval = setInterval(() => {
        index += 1; setCount(index);
        if (index >= text.length) clearInterval(interval);
      }, speed);
    }, delay);
    return () => { clearTimeout(timer); clearInterval(interval); };
  }, [text, delay, speed, reduced]);
  return <span className={`typewriter ${className}`}><span className="sr-only">{text}</span><span className="typewriter__reserve" aria-hidden="true">{text}</span><span className="typewriter__visible" aria-hidden="true">{reduced ? text : text.slice(0, count)}</span></span>;
}
