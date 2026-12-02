// All times are milliseconds. SPEED = 1.5 makes the entire sequence 50% longer.
export const SPEED = 1;
export const INTRO_TIMING = {
  spark: { delay: 0, duration: 1200, cursorDelay: 300, cursorBlink: 480 },
  boot: { delay: 1200, duration: 2000, lineStagger: 650, lineDuration: 600 },
  panels: { delay: 3200, stagger: 150, duration: 850 },
  name: { delay: 3200, letterStagger: 115, letterDuration: 500 },
  dot: { delay: 4600, duration: 600 },
  roles: { delay: 5200, step: 450, slideDuration: 150 },
  reveal: { delay: 6600, duration: 1400 },
  startup: { duration: 3200 },
  watchdog: { duration: 11000 },
  easing: {
    entrance: [0.22, 1, 0.36, 1],
    large: [0.65, 0, 0.35, 1],
  },
} as const;

export function getIntroTiming(speed = SPEED) {
  if (!Number.isFinite(speed) || speed <= 0) throw new Error("Intro SPEED must be a positive number.");
  const scale = <T extends Record<string, number>>(stage: T) => Object.fromEntries(Object.entries(stage).map(([key, value]) => [key, value * speed])) as { [K in keyof T]: number };
  return {
    spark: scale(INTRO_TIMING.spark), boot: scale(INTRO_TIMING.boot),
    panels: scale(INTRO_TIMING.panels), name: scale(INTRO_TIMING.name),
    dot: scale(INTRO_TIMING.dot), roles: scale(INTRO_TIMING.roles),
    reveal: scale(INTRO_TIMING.reveal), startup: scale(INTRO_TIMING.startup),
    watchdog: scale(INTRO_TIMING.watchdog),
    easing: INTRO_TIMING.easing,
  };
}

export const INTRO_SEEN_KEY = "ye-thiha:intro:last-seen:v2";
export const INTRO_INTERVAL_MS = 14 * 24 * 60 * 60 * 1000;

export interface PortfolioIntroController {
  active: boolean;
  startedAt: number;
  revealing: boolean;
  attach: () => void;
  claimTimeline: () => void;
  reveal: () => void;
  finish: (reason?: string) => void;
}

declare global {
  interface Window {
    __portfolioIntro?: PortfolioIntroController;
    __portfolioIntroTiming?: ReturnType<typeof getIntroTiming>;
  }
}
