// All times are milliseconds. Set SPEED to 1.5 for 50% slower playback.
export const SPEED = 1;
export const INTRO_TIMING = {
  line: { delay: 0, duration: 600 },
  progress: { delay: 600, duration: 1600, fadeDuration: 800 },
  posters: { delay: 1000, stagger: 180, duration: 700 },
  title: { delay: 2400, duration: 1000 },
  // The name holds from 3.4–3.8s while the subtitle fades in.
  subtitle: { delay: 3400, duration: 500 },
  composition: { fadeDelay: 3800, fadeDuration: 500 },
  curtain: { delay: 3800, duration: 800 },
  watchdog: { duration: 7000 },
  easing: {
    entrance: [0.22, 1, 0.36, 1],
    curtain: [0.65, 0, 0.35, 1],
  },
} as const;

export function getIntroTiming(speed = SPEED) {
  if (!Number.isFinite(speed) || speed <= 0) throw new Error("Intro SPEED must be a positive number.");
  const scale = <T extends Record<string, number>>(stage: T) => Object.fromEntries(Object.entries(stage).map(([key, value]) => [key, value * speed])) as { [K in keyof T]: number };
  return {
    line: scale(INTRO_TIMING.line), progress: scale(INTRO_TIMING.progress),
    posters: scale(INTRO_TIMING.posters), title: scale(INTRO_TIMING.title),
    subtitle: scale(INTRO_TIMING.subtitle), composition: scale(INTRO_TIMING.composition),
    curtain: scale(INTRO_TIMING.curtain), watchdog: scale(INTRO_TIMING.watchdog),
    easing: INTRO_TIMING.easing,
  };
}

export interface PortfolioIntroController {
  active: boolean;
  startedAt: number;
  attach: () => void;
  reveal: () => void;
  finish: (reason?: string) => void;
}

declare global {
  interface Window {
    __portfolioIntro?: PortfolioIntroController;
    __portfolioIntroTiming?: ReturnType<typeof getIntroTiming>;
  }
}
