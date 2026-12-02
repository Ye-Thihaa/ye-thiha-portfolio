import { StrictMode } from "react";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { LayoutGroup } from "framer-motion";
import { MemoryRouter, useNavigate } from "react-router-dom";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PortfolioIntro from "@/components/PortfolioIntro";
import IntroHeroName from "@/components/IntroHeroName";
import { BOOT_LINES, createIntroSampler } from "@/lib/intro-frame";
import { getIntroTiming, INTRO_INTERVAL_MS, INTRO_SEEN_KEY } from "@/lib/portfolio-intro";
import { injectIntroTiming } from "../../server/intro-html";

const html = readFileSync("index.html", "utf8");
const start = (speed?: number) => {
  const bootstrap = injectIntroTiming(html, speed).match(/<script id="portfolio-intro-bootstrap">([\s\S]*?)<\/script>/)?.[1];
  if (!bootstrap) throw new Error("Missing production intro bootstrap");
  new Function("window", "document", bootstrap)(window, document);
  window.__portfolioIntro?.attach();
};

beforeEach(() => {
  vi.useFakeTimers();
  window.history.replaceState(null, "", "/");
  localStorage.clear();
  delete window.__portfolioIntro; delete window.__portfolioIntroTiming;
  document.documentElement.classList.remove("intro-pending", "intro-revealing", "intro-motion-ready");
  document.body.innerHTML = '<div id="root" tabindex="-1"><main id="main-content" tabindex="-1">Real page</main></div><div id="portfolio-intro"><div id="portfolio-intro-art" aria-hidden="true"></div><p class="intro-progress"><output id="portfolio-intro-count">0 / 100</output></p><div id="portfolio-intro-progress"></div><button id="portfolio-intro-skip">Skip</button></div>';
});
afterEach(() => {
  act(() => window.__portfolioIntro?.finish()); cleanup();
  vi.useRealTimers(); vi.restoreAllMocks(); localStorage.clear();
  delete (navigator as Navigator & { connection?: unknown }).connection;
  document.body.innerHTML = ""; document.body.style.overflow = "";
  document.head.querySelectorAll('link[href="/fonts/caveat-brush-latin.woff2"]').forEach((link) => link.remove());
  delete window.__portfolioIntro; delete window.__portfolioIntroTiming;
});

describe("14-day pre-paint guard", () => {
  it("isolates the page, records even skipped intros, and restores focus and attributes", () => {
    const root = document.getElementById("root")!;
    root.setAttribute("aria-hidden", "false"); start();
    expect(root.inert).toBe(true);
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(document.getElementById("portfolio-intro-skip")).toHaveFocus();
    fireEvent.click(document.getElementById("portfolio-intro-skip")!);
    expect(root).toHaveAttribute("aria-hidden", "false");
    expect(root.inert).not.toBe(true);
    expect(document.getElementById("main-content")).toHaveFocus();
    expect(Number(localStorage.getItem(INTRO_SEEN_KEY))).toBe(Date.now());
    start(); expect(window.__portfolioIntro?.active).toBe(false);
  });

  it("suppresses a later visit within 14 days and allows one at expiry", () => {
    localStorage.setItem(INTRO_SEEN_KEY, String(Date.now() - INTRO_INTERVAL_MS + 1));
    start(); expect(window.__portfolioIntro).toBeUndefined();
    vi.setSystemTime(Date.now() + 1); start();
    expect(window.__portfolioIntro?.active).toBe(true);
  });

  it.each(["Escape", "Enter", "Tab"])("skips with %s before React loads", (key) => {
    start(); fireEvent.keyDown(document, { key });
    expect(window.__portfolioIntro?.active).toBe(false);
    expect(document.getElementById("root")).not.toHaveAttribute("aria-hidden");
    expect(localStorage.getItem(INTRO_SEEN_KEY)).not.toBeNull();
  });

  it("skips on a click anywhere in the overlay", () => {
    start(); fireEvent.click(document.getElementById("portfolio-intro-art")!);
    expect(window.__portfolioIntro?.active).toBe(false);
  });

  it("bypasses inner pages and anchor arrivals without consuming the Home visit", () => {
    window.history.replaceState(null, "", "/projects"); start();
    expect(window.__portfolioIntro).toBeUndefined();
    expect(localStorage.getItem(INTRO_SEEN_KEY)).toBeNull();
    window.history.replaceState(null, "", "/#main-content"); start();
    expect(window.__portfolioIntro).toBeUndefined();
  });

  it("bypasses reduced motion and blocked storage", () => {
    const media = vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    start(); expect(window.__portfolioIntro).toBeUndefined();
    media.mockRestore(); localStorage.clear();
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("Storage blocked"); });
    start(); expect(window.__portfolioIntro).toBeUndefined();
  });

  it.each([{ saveData: true }, { effectiveType: "2g" }, { effectiveType: "3g" }, { downlink: .5 }])("bypasses a slow/save-data connection: %j", (connection) => {
    Object.defineProperty(navigator, "connection", { configurable: true, value: connection });
    start(); expect(window.__portfolioIntro).toBeUndefined();
  });

  it("releases a slow application startup at 3.2 seconds", () => {
    start(); vi.advanceTimersByTime(3200);
    expect(window.__portfolioIntro?.active).toBe(false);
    expect(document.getElementById("root")).not.toHaveAttribute("aria-hidden");
  });

  it("has an independent 11-second watchdog if the timeline and normal deadline stop", () => {
    document.body.style.overflow = "clip";
    const scheduled = vi.spyOn(window, "setTimeout"); start();
    window.__portfolioIntro?.claimTimeline();
    const normal = scheduled.mock.calls.findIndex(([, delay]) => delay === 8000);
    window.clearTimeout(scheduled.mock.results[normal].value);
    vi.advanceTimersByTime(10999); expect(window.__portfolioIntro?.active).toBe(true);
    vi.advanceTimersByTime(1); expect(window.__portfolioIntro?.active).toBe(false);
    expect(document.getElementById("root")!.inert).not.toBe(true);
    expect(document.body.style.overflow).toBe("clip");
  });

  it("scales the entire timeline with SPEED", () => {
    start(1.5); window.__portfolioIntro?.claimTimeline();
    vi.advanceTimersByTime(11999); expect(window.__portfolioIntro?.active).toBe(true);
    vi.advanceTimersByTime(1); expect(window.__portfolioIntro?.active).toBe(false);
  });
});

describe("master timeline", () => {
  it("types the exact boot copy, then finishes the counter and progress line", () => {
    const sample = createIntroSampler(getIntroTiming());
    expect(sample(1200).count).toBe(0);
    expect(sample(2200).count).toBe(50);
    expect(sample(3200).count).toBe(100);
    expect(sample(3200).bootLines).toEqual(BOOT_LINES);
    expect(sample(3200).progress).toBe(1);
  });

  it("reveals every name letter, completes one dot bounce, cycles roles, and opens the circle", () => {
    const sample = createIntroSampler(getIntroTiming());
    expect(sample(4600).letters.every((value) => value === 1)).toBe(true);
    expect(sample(5000).dotY).toBeLessThan(0);
    expect(sample(5200).dotY).toBeCloseTo(0);
    expect(sample(5200).roleOffset).toBe(0);
    expect(sample(5800).roleOffset).toBe(1);
    expect(sample(6500).roleOffset).toBe(2);
    expect(sample(6600).handoff).toBe(true);
    expect(sample(7300).reveal).toBeGreaterThan(0);
    expect(sample(8000).reveal).toBe(1);
  });

  it("mounts real content immediately, requests no intro images, and cleans up in StrictMode", () => {
    start(); render(<StrictMode><LayoutGroup><MemoryRouter><main id="main-content" tabIndex={-1}><IntroHeroName name="Ye Thiha" />Real Home content</main><PortfolioIntro /></MemoryRouter></LayoutGroup></StrictMode>, { container: document.getElementById("root")! });
    expect(document.getElementById("main-content")).toHaveTextContent("Real Home content");
    const art = document.getElementById("portfolio-intro-art")!;
    expect(art.querySelectorAll("img,image,[src]")).toHaveLength(0);
    expect(document.head.querySelectorAll('link[as="image"]')).toHaveLength(0);
    expect(art.querySelectorAll(".intro-panel")).toHaveLength(5);
    act(() => vi.advanceTimersByTime(8000));
    expect(window.__portfolioIntro?.active).toBe(false);
    expect(art.children.length).toBe(0);
    expect(document.getElementById("root")).not.toHaveAttribute("aria-hidden");
    expect(document.getElementById("home-title")).toHaveTextContent("Ye Thiha.");
  });

  it("cancels on route changes without replaying", () => {
    let navigate: ReturnType<typeof useNavigate>;
    function Content() { navigate = useNavigate(); return <><main id="main-content" tabIndex={-1}>Content</main><PortfolioIntro /></>; }
    start(); render(<MemoryRouter><Content /></MemoryRouter>, { container: document.getElementById("root")! });
    act(() => navigate("/about")); expect(window.__portfolioIntro?.active).toBe(false);
    act(() => navigate("/")); expect(document.getElementById("portfolio-intro-art")!.children.length).toBe(0);
  });
});
