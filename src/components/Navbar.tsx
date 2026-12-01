import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import Switch from "./Switch";
import { navigation, site } from "@/data/site";

export default function Navbar() {
  const { pathname } = useLocation();
  const { resolvedTheme, setTheme } = useTheme();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.close(); }, [pathname]);
  const isActive = (path: string) => path === "/" ? pathname === path : pathname.startsWith(path);
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header"><div className="site-header__inner">
      <Link to="/" className="site-brand" aria-label={`${site.name} home`}>{site.name}<span aria-hidden="true">.</span></Link>
      <nav className="site-desktop-nav" aria-label="Main navigation">{navigation.map((item) => <Link key={item.path} to={item.path} aria-current={isActive(item.path) ? "page" : undefined}>{item.label}</Link>)}</nav>
      <div className="site-header__controls"><Switch checked={resolvedTheme === "dark"} onChange={(checked) => setTheme(checked ? "dark" : "light")} ariaLabel="Toggle theme" /><button type="button" className="site-menu-button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Menu size={21} /></button></div>
    </div></header>
    <dialog ref={dialog} className="site-menu" aria-label="Navigation menu" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="site-menu__heading"><span>Menu</span><button type="button" aria-label="Close menu" onClick={() => dialog.current?.close()}><X size={22} /></button></div>
      <nav aria-label="Mobile navigation">{navigation.map((item) => <Link key={item.path} to={item.path} aria-current={isActive(item.path) ? "page" : undefined} onClick={() => dialog.current?.close()}>{item.label}</Link>)}</nav><p>{site.copyright}</p>
    </dialog>
  </>;
}
