import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import PixelLogo from "./PixelLogo";
import ThemeToggle from "./ThemeToggle";
import { navigation, site } from "@/data/site";

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const { resolvedTheme } = useTheme();
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const isActive = (path: string) => path === "/" ? pathname === path : pathname.startsWith(path);

  useEffect(() => { setOpen(false); dialog.current?.close(); setHidden(false); }, [pathname, hash]);
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", resolvedTheme === "dark" ? "#0a0a0a" : "#f6f5f2");
  }, [resolvedTheme]);
  useEffect(() => {
    let previous = window.scrollY;
    let frame = 0;
    setScrolled(previous > 24);
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const current = Math.max(0, window.scrollY);
        setScrolled(current > 24);
        if (Math.abs(current - previous) > 6 || current < 24) {
          setHidden(current > 96 && current > previous);
          previous = current;
        }
        frame = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const media = window.matchMedia("(min-width: 768px)");
    const closeDesktop = () => { if (media.matches) { dialog.current?.close(); setOpen(false); } };
    media.addEventListener("change", closeDesktop);
    return () => { document.body.style.overflow = overflow; media.removeEventListener("change", closeDesktop); };
  }, [open]);
  const close = () => { dialog.current?.close(); setOpen(false); };

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""}`} onFocusCapture={() => setHidden(false)}>
      <div className="site-header__inner">
        <Link to="/" className="site-brand" aria-label={`${site.name} home`}><span className="site-brand__mark" aria-hidden="true"><PixelLogo size={26} /></span><span>{site.name}</span></Link>
        <LayoutGroup id="desktop-navigation"><nav className="site-desktop-nav" aria-label="Main navigation">{navigation.map((item) => <Link key={item.path} to={item.path} aria-current={isActive(item.path) ? "page" : undefined}>{item.label}{isActive(item.path) && <motion.span className="site-nav-underline" layoutId={reduced ? undefined : "active-route"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .25, ease: "easeOut" }} />}</Link>)}</nav></LayoutGroup>
        <div className="site-header__controls"><Link to="/contact" className="site-hire chapter-pill">Hire Me</Link><div className="site-desktop-theme"><ThemeToggle /></div><button type="button" className="site-menu-button" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-navigation-dialog" onClick={() => { dialog.current?.showModal(); setOpen(true); }}><Menu size={22} /></button></div>
      </div>
    </header>
    <dialog ref={dialog} id="mobile-navigation-dialog" className="site-menu" aria-label="Navigation menu" onClose={() => setOpen(false)}>
      <div className="site-menu__heading"><span>{site.name} / Menu</span><button type="button" autoFocus aria-label="Close menu" onClick={close}><X size={24} /></button></div>
      <motion.nav aria-label="Mobile navigation" initial="hidden" animate={open ? "visible" : "hidden"} variants={{ hidden: {}, visible: { transition: { staggerChildren: reduced ? 0 : .055 } } }}>{navigation.map((item) => <motion.div key={item.path} variants={{ hidden: { opacity: 0, y: reduced ? 0 : 10 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: reduced ? .1 : .25 }}><Link to={item.path} aria-current={isActive(item.path) ? "page" : undefined} onClick={close}>{item.label}</Link></motion.div>)}</motion.nav>
      <div className="site-menu__bottom"><Link to="/contact" className="site-hire chapter-pill" onClick={close}>Hire Me</Link><ThemeToggle /><p>{site.copyright}</p></div>
    </dialog>
  </>;
}
