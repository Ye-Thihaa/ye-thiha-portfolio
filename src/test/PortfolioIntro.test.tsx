import { StrictMode } from "react";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PortfolioIntro from "@/components/PortfolioIntro";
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
  sessionStorage.clear();
  delete window.__portfolioIntro;
  delete window.__portfolioIntroTiming;
  document.documentElement.classList.remove("intro-pending", "intro-revealing");
  document.body.innerHTML = '<div id="root" tabindex="-1"><main id="main-content" tabindex="-1">Real page</main></div><div id="portfolio-intro"><div id="portfolio-intro-art" aria-hidden="true"></div><output id="portfolio-intro-count"></output><button id="portfolio-intro-skip">Skip</button></div>';
});
afterEach(() => {
  act(() => window.__portfolioIntro?.finish());
  cleanup(); vi.useRealTimers(); vi.restoreAllMocks();
  sessionStorage.clear(); document.body.innerHTML = ""; document.body.style.overflow = "";
  document.head.querySelectorAll('link[href="/fonts/caveat-brush-latin.woff2"]').forEach((link) => link.remove());
  delete window.__portfolioIntro;
  delete window.__portfolioIntroTiming;
});

describe("pre-paint intro guard", () => {
  it("runs once per session, isolates the page, and restores focus and prior attributes", () => {
    const root = document.getElementById("root")!;
    root.setAttribute("aria-hidden", "false");
    start();
    expect(window.__portfolioIntro?.active).toBe(true);
    expect(root.inert).toBe(true);
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(document.getElementById("portfolio-intro-skip")).toHaveFocus();
    fireEvent.click(document.getElementById("portfolio-intro-skip")!);
    expect(root).toHaveAttribute("aria-hidden", "false");
    expect(root.inert).not.toBe(true);
    expect(document.getElementById("main-content")).toHaveFocus();
    start();
    expect(window.__portfolioIntro?.active).toBe(false);
    expect(document.documentElement).not.toHaveClass("intro-pending");
  });

  it.each(["Escape", "Enter", "Tab"])("skips immediately with %s before React loads", (key) => {
    start(); fireEvent.keyDown(document, { key });
    expect(window.__portfolioIntro?.active).toBe(false);
    expect(document.getElementById("root")).not.toHaveAttribute("aria-hidden");
  });

  it("skips on any click and never waits for unavailable image assets", () => {
    start(); fireEvent.click(document.getElementById("portfolio-intro-art")!);
    expect(window.__portfolioIntro?.active).toBe(false);
  });

  it("releases the page at seven seconds if the normal deadline fails", () => {
    document.body.style.overflow = "clip";
    const scheduled = vi.spyOn(window, "setTimeout");
    start();
    // Simulate failure of the normal deadline to exercise the independent watchdog.
    const normal = scheduled.mock.calls.findIndex(([, delay]) => delay === 4600);
    window.clearTimeout(scheduled.mock.results[normal].value);
    vi.advanceTimersByTime(6999);
    expect(window.__portfolioIntro?.active).toBe(true);
    vi.advanceTimersByTime(1);
    expect(document.documentElement).not.toHaveClass("intro-pending");
    expect(document.getElementById("root")!.inert).not.toBe(true);
    expect(document.body.style.overflow).toBe("clip");
  });

  it("normally releases the page at 4.6 seconds without waiting for React", () => {
    start(); vi.advanceTimersByTime(4599);
    expect(window.__portfolioIntro?.active).toBe(true);
    vi.advanceTimersByTime(1);
    expect(window.__portfolioIntro?.active).toBe(false);
    expect(document.getElementById("root")).not.toHaveAttribute("aria-hidden");
  });

  it("delays the counter until 600ms and counts over 1.6 seconds", () => {
    start(); vi.advanceTimersByTime(599);
    expect(document.getElementById("portfolio-intro-count")).toHaveTextContent("0 / 100");
    vi.advanceTimersByTime(801);
    expect(document.getElementById("portfolio-intro-count")).toHaveTextContent("50 / 100");
    vi.advanceTimersByTime(816);
    expect(document.getElementById("portfolio-intro-count")).toHaveTextContent("100 / 100");
    expect(document.documentElement.style.getPropertyValue("--intro-progress-fade-duration")).toBe("800ms");
  });

  it("scales the early controller, counter, CSS fade, and deadline with SPEED", () => {
    start(1.5);
    expect(document.documentElement.style.getPropertyValue("--intro-progress-delay")).toBe("900ms");
    expect(document.documentElement.style.getPropertyValue("--intro-page-reveal-duration")).toBe("1200ms");
    vi.advanceTimersByTime(6899);
    expect(window.__portfolioIntro?.active).toBe(true);
    vi.advanceTimersByTime(1);
    expect(window.__portfolioIntro?.active).toBe(false);
  });

  it("bypasses inner-page arrivals and does not replay on a later Home visit", () => {
    window.history.replaceState(null, "", "/projects"); start();
    expect(window.__portfolioIntro).toBeUndefined();
    window.history.replaceState(null, "", "/"); start();
    expect(window.__portfolioIntro).toBeUndefined();
  });

  it("bypasses anchor arrivals, reduced motion, and unavailable session storage", () => {
    window.history.replaceState(null, "", "/#main-content"); start();
    expect(window.__portfolioIntro).toBeUndefined();
    sessionStorage.clear(); window.history.replaceState(null, "", "/");
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    start(); expect(window.__portfolioIntro).toBeUndefined();
    vi.restoreAllMocks(); sessionStorage.clear();
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("Storage blocked"); });
    start(); expect(window.__portfolioIntro).toBeUndefined();
  });
});

describe("React intro lifecycle", () => {
  it("keeps the real page mounted and completes under StrictMode without waiting for assets", () => {
    start();
    render(<StrictMode><MemoryRouter><main id="main-content" tabIndex={-1}>Real Home content</main><PortfolioIntro /></MemoryRouter></StrictMode>, { container: document.getElementById("root")! });
    expect(document.getElementById("main-content")).toHaveTextContent("Real Home content");
    expect(document.getElementById("portfolio-intro-art")!.children.length).toBeGreaterThan(0);
    act(() => vi.advanceTimersByTime(4600));
    expect(window.__portfolioIntro?.active).toBe(false);
    expect(document.getElementById("portfolio-intro-art")!.children.length).toBe(0);
    expect(document.getElementById("root")).not.toHaveAttribute("aria-hidden");
  });

  it("cancels on route changes without replaying", () => {
    let navigate: ReturnType<typeof useNavigate>;
    function Content() { navigate = useNavigate(); return <><main id="main-content" tabIndex={-1}>Content</main><PortfolioIntro /></>; }
    start(); render(<MemoryRouter><Content /></MemoryRouter>, { container: document.getElementById("root")! });
    act(() => navigate("/about"));
    expect(window.__portfolioIntro?.active).toBe(false);
    act(() => navigate("/"));
    expect(document.getElementById("portfolio-intro-art")!.children.length).toBe(0);
  });
});
