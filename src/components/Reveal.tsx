import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Keep content readable before observation; animate only a subtle fade and offset. */
export default function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={{ opacity: reduced ? 1 : .8, y: reduced ? 0 : 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .08 }} transition={{ duration: reduced ? .15 : .55, delay: reduced ? 0 : delay }}>{children}</motion.div>;
}
