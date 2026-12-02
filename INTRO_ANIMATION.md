# Chapter 0 intro

The inline `portfolio-intro-bootstrap` script and critical CSS in `index.html` decide eligibility before paint. Only a first, unanchored Home arrival in a session can play. Direct inner-page arrivals consume the session flag, so later SPA navigation to Home does not replay it. Reduced motion and blocked session storage bypass the intro entirely.

The static overlay and Skip button exist before the application bundle loads. The bootstrap owns dismissal, temporary root `inert` / `aria-hidden`, focus restoration, and a four-second timeout that does not depend on React, fonts, or images. Click, Escape, Enter, or Tab skips immediately. Page hiding, navigation, or enabling reduced motion also ends it. Scroll locking is scoped to the temporary root class; existing body styles are preserved, and stable scrollbar gutters prevent horizontal shifts.

`PortfolioIntro.tsx` portals decorative Framer Motion artwork into the overlay while the actual route renders underneath. The visual counter describes the intro timeline, not download progress; it is hidden from assistive technology. The only intro focus target is the immediately available Skip button. Completion restores focus to the prior connected control or main content.

The sequence uses the existing fonts and project poster records: line 0–450ms, strips starting at 200ms with 80ms stagger, brush reveal at 650ms, curtains at 1550–2200ms. The clock starts in the initial head script, not after React loads. Normal playback ends at 2.2 seconds on that clock, with a separate four-second watchdog. Late React startup catches up to the current phase or bypasses the artwork entirely. Missing assets never gate completion. Only active-intro posters are preloaded (three on mobile, five otherwise), at low priority; the brush font preload is conditional on eligibility.

To replay locally, clear `sessionStorage` key `ye-thiha:intro:v1` and reload `/`. No production replay query or persistent setting is added. `src/test/PortfolioIntro.test.tsx` exercises the actual inline bootstrap, blocked storage, missing-bundle timeout, immediate skipping, reduced motion, StrictMode, and route changes.
