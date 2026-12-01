import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface TurnstileApi { render(container: HTMLElement, options: { sitekey: string; action: string; size: string; theme: string; callback: (token: string) => void; "expired-callback": () => void; "error-callback": () => void }): string; remove(id: string): void; }
declare global { interface Window { turnstile?: TurnstileApi; } }
let ready: Promise<void> | undefined;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve();
  if (!ready) ready = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => { ready = undefined; script.remove(); reject(new Error("Spam check could not load.")); };
    document.head.appendChild(script);
  });
  return ready;
}

export default function Turnstile({ siteKey, resetKey, onToken, onError }: { siteKey: string; resetKey: number; onToken: (token: string) => void; onError: () => void }) {
  const element = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onToken, onError });
  callbacks.current = { onToken, onError };
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    let active = true; let id: string | undefined;
    callbacks.current.onToken("");
    loadTurnstile().then(() => {
      if (!active || !element.current || !window.turnstile) return;
      id = window.turnstile.render(element.current, { sitekey: siteKey, action: "contact", size: element.current.clientWidth < 300 ? "compact" : "flexible", theme: resolvedTheme || "auto", callback: (token) => callbacks.current.onToken(token), "expired-callback": () => callbacks.current.onToken(""), "error-callback": () => { callbacks.current.onToken(""); callbacks.current.onError(); } });
    }).catch(() => { if (active) callbacks.current.onError(); });
    return () => { active = false; if (id) window.turnstile?.remove(id); };
  }, [siteKey, resetKey, resolvedTheme]);
  return <div ref={element} className="turnstile-widget" />;
}
