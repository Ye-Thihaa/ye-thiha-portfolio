# Chapter 0 intro

The inline `portfolio-intro-bootstrap` script and critical CSS in `index.html` decide eligibility before paint. Only a first, unanchored Home arrival in a session can play. Direct inner-page arrivals consume the session flag, so later SPA navigation to Home does not replay it. Reduced motion and blocked session storage bypass the intro entirely.

The static overlay and Skip button exist before the application bundle loads. The bootstrap owns dismissal, temporary root `inert` / `aria-hidden`, focus restoration, and a seven-second default watchdog that does not depend on React, fonts, or images. Click, Escape, Enter, or Tab skips immediately. Page hiding, navigation, or enabling reduced motion also ends it. Scroll locking is scoped to the temporary root class; existing body styles are preserved, and stable scrollbar gutters prevent horizontal shifts.

`PortfolioIntro.tsx` portals decorative Framer Motion artwork into the overlay while the actual route renders underneath. The visual counter describes the intro timeline, not download progress; it is hidden from assistive technology. The only intro focus target is the immediately available Skip button. Completion restores focus to the prior connected control or main content.

All values live together at the top of `src/lib/portfolio-intro.ts`: edit `INTRO_TIMING` (milliseconds) or set `SPEED = 1.5` for 50% slower playback. `SPEED` scales the whole timeline, including the watchdog, so slower settings are not cut off. Vite embeds those same resolved values in the initial inline script through `server/intro-html.ts`; no extra timing request or duplicated HTML constants are needed. Restart the dev server after editing timing if it has not restarted automatically.

At SPEED 1: line 0–600ms; loading label fades in at 600–1400ms; counter runs 600–2200ms; posters start at 1000ms with 180ms stagger and 700ms duration (the fifth finishes at 2420ms); name reveals at 2400–3400ms. The name holds through 3800ms while the subtitle fades at 3400–3900ms. Curtains and page fade run at 3800–4600ms. Entrance easing is `(0.22, 1, 0.36, 1)`; curtain easing is `(0.65, 0, 0.35, 1)`.

The clock starts in the initial head script, not after React loads. Normal playback ends at 4.6 seconds on that clock, with a separate seven-second watchdog. At SPEED 1.5, those become 6.9 and 10.5 seconds. Late React startup catches up to the current phase or bypasses the artwork entirely. Missing assets never gate completion. Only active-intro posters are preloaded (three on mobile, five otherwise), at low priority; the brush font preload is conditional on eligibility.

To replay locally, clear `sessionStorage` key `ye-thiha:intro:v1` and reload `/`. No production replay query or persistent setting is added. `src/test/PortfolioIntro.test.tsx` exercises the actual inline bootstrap, blocked storage, missing-bundle timeout, immediate skipping, reduced motion, StrictMode, and route changes.
