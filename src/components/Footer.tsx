import { Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { navigation, site } from "@/data/site";

export default function Footer() {
  return <footer className="site-footer"><div className="site-footer__inner"><div><Link className="site-brand" to="/">{site.name}</Link><p>{site.copyright}</p></div><nav aria-label="Footer navigation">{navigation.map((item) => <Link key={item.path} to={item.path}>{item.label}</Link>)}</nav><div className="site-socials"><a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={20} /></a><a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a><a href={`mailto:${site.email}`} aria-label="Email Ye Thiha"><Mail size={20} /></a></div></div></footer>;
}
