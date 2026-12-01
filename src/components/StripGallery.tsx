import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface StripItem { slug: string; title: string; category: string; }
interface StripGalleryProps<T extends StripItem> {
  items: T[];
  label: string;
  selectedSlug: string | null;
  onSelect: (item: T) => void;
  renderPoster: (item: T, selected: boolean) => ReactNode;
  renderCaption: (item: T) => ReactNode;
  renderDetail?: (item: T) => ReactNode;
  onClose?: () => void;
  closeLabel?: string;
  className?: string;
}

/** Shared chapter row. Inline details keep the other chapters within the focus scope. */
export default function StripGallery<T extends StripItem>({ items, label, selectedSlug, onSelect, renderPoster, renderCaption, renderDetail, onClose, closeLabel = "Close chapter", className = "" }: StripGalleryProps<T>) {
  const reduced = useReducedMotion();
  const scope = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const isOpen = Boolean(selectedSlug && renderDetail);
  const closeCallback = useRef(onClose);
  closeCallback.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    trigger.current = document.activeElement as HTMLElement;
    closeButton.current?.focus({ preventScroll: true });
    const focusable = () => Array.from(scope.current?.querySelectorAll<HTMLElement>("button:not([disabled]), a[href], summary, [tabindex='0']") || []).filter((el) => {
      const details = el.closest("details");
      return !el.closest("[inert]") && (!details || details.open || el.tagName === "SUMMARY");
    });
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); closeCallback.current?.(); }
      if (event.key !== "Tab") return;
      const controls = focusable();
      const first = controls[0]; const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    const containFocus = (event: FocusEvent) => {
      if (event.target instanceof Node && !scope.current?.contains(event.target)) closeButton.current?.focus({ preventScroll: true });
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("focusin", containFocus);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("focusin", containFocus);
      trigger.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) closeButton.current?.focus({ preventScroll: true });
  }, [selectedSlug, isOpen]);

  return <div ref={scope} className={`project-strip ${className} ${isOpen ? "strip-gallery--open" : ""}`} role={isOpen ? "dialog" : "group"} aria-label={label}>
    {items.map((item) => {
      const selected = selectedSlug === item.slug;
      return <motion.div key={item.slug} layout={!reduced} transition={{ duration: reduced ? .15 : .55, ease: [0.22, 1, 0.36, 1] }} className={`project-card-wrap ${selectedSlug && !selected ? "project-card-wrap--collapsed" : ""} ${selected ? "strip-gallery__selected" : ""}`}>
        <div className="strip-gallery__poster" onClickCapture={() => { if (!isOpen) trigger.current = document.activeElement as HTMLElement; }}>
          {renderPoster(item, selected)}
          <div className="project-card-copy">{renderCaption(item)}</div>
        </div>
        <AnimatePresence initial={false}>
          {selected && renderDetail && <motion.section key={item.slug} className="strip-gallery__detail" aria-labelledby={`${titleId}-${item.slug}`} initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? .15 : .3, delay: reduced ? 0 : .15 }}>
            <button ref={closeButton} type="button" className="icon-button" onClick={onClose} aria-label={closeLabel}><X size={18} /></button>
            <h3 id={`${titleId}-${item.slug}`}>{item.title}</h3>
            {renderDetail(item)}
          </motion.section>}
        </AnimatePresence>
      </motion.div>;
    })}
  </div>;
}
