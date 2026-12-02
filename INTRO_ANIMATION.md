# Eight-second Chapter 0 intro

Edit the single `INTRO_TIMING` object and `SPEED` at the top of `src/lib/portfolio-intro.ts`. Values are milliseconds; `SPEED = 1.5` makes the sequence and safety deadlines 50% longer. Vite embeds the resolved configuration before paint using `server/intro-html.ts`, so no timing script request is needed.

At SPEED 1, the master timeline runs Spark (0–1.2s), Boot (1.2–3.2s), Name (3.2–5.2s), Role (5.2–6.6s), then Reveal (6.6–8s). Entrances use `(0.22, 1, 0.36, 1)`; large movements use `(0.65, 0, 0.35, 1)`. `PortfolioIntro.tsx` owns one Framer Motion clock, and the pure sampler in `src/lib/intro-frame.ts` derives every visual from that time: typed lines, counter, progress, cursor, plain panels, letter masks, one dot bounce, role slides, and circle radius. There are no project imports, names, image elements, image preloads, or image URLs in the intro. The grid is CSS; the clip is inline SVG geometry. The real page retains its existing assets.

The circular clip removes the overlay around the dot's measured center. It never clips or hides the real page for painting. The actual Home H1 is mounted immediately. At 6.6s, a shared `portfolio-name` layoutId inside one LayoutGroup hands the intro name to `IntroHeroName.tsx`, while the navbar opacity follows the same master clock. H1 layout dimensions stay reserved; motion uses transforms and the overlay is fixed.

The pre-paint bootstrap in `index.html` allows only unanchored initial Home arrivals. It stores a timestamp in localStorage under `ye-thiha:intro:last-seen:v2`, suppressing another intro for 14 days. Skipping counts as seen. Direct inner pages and SPA route changes do not play the intro. Reduced motion, Save-Data, 2G/3G, measured downlink below 1Mbps, and unavailable storage bypass it. The automatic reduced-motion/connection bypass on Home also counts as seen.

Skip is available before React loads. Click, Escape, Enter, or Tab dismisses immediately; page hiding, navigation, and a change to reduced motion or a slow connection also dismiss. Temporary root inert/aria-hidden and scroll locking are restored, with focus returned to the main content or prior control. Decorative text/counters are hidden from assistive technology.

The document clock starts before the application bundle. If React cannot claim the timeline by 3.2s, the startup fallback dismisses it. A normal 8s deadline and independent 11s watchdog cannot depend on animation frames, fonts, or assets. Late but usable startup seeks into the current phase rather than adding eight seconds after React loads.

To replay locally, remove the localStorage key `ye-thiha:intro:last-seen:v2` and reload `/` (or use a fresh browser profile). The old sessionStorage key is no longer used. Tests exercise the production bootstrap, expiry, skipping, reduced motion, connection hints, startup/watchdog recovery, the master sampler, no-image rendering, StrictMode, and navigation.

## Verification

Browser checks covered 320px, 768px, and 1920px, the circular cutout and shared-name handoff, repeat visits, no intro images, and a 5.5s-delayed application bundle. The hero's final bounds matched its original bounds; no console errors appeared. A fast-connection fixture exercised the full intro because the test browser's actual 0.45Mbps connection correctly triggered the production fallback.

All 31 tests, typecheck, and production build pass. Changed files pass ESLint; repository-wide lint still reports six existing errors and seven warnings outside this change. The final standard production Lighthouse run scored 92 performance / 100 accessibility / 100 best practices / 100 SEO, with LCP 3.1s and CLS 0 (an earlier run scored 86 performance with 300ms total blocking time; the confirmation run had 170ms). A separate fast-connection fixture kept the full intro enabled during Lighthouse: 90 / 100 / 100 / 100, LCP 3.2s, CLS 0, and 210ms total blocking time. That run reported a slower-than-expected test CPU.
