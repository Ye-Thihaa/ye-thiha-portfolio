# Home content

Edit profile branding, email, navigation, proof placeholders, proposed services, and the Prologue teaser in `src/data/site.ts`.

The featured gallery reads `src/data/projects.ts` directly. Its order follows the chapter numbers: SwarmLens, DevHabit, Fusion 11, KeyBurm, Exam Room Generator. Clicking a poster opens `/projects#project=<slug>`.

The portrait and grouped skills come from `src/data/about.ts`, keeping them in sync with About. Supply WebP/AVIF portrait files and an optional responsive `srcSet` there. Image dimensions and the typing line reserve their layout space. This Vite app uses native responsive images rather than Next.js image APIs.

Replace proof values with verified numbers and confirm proposed service names before publication. The missing biography sentence and portrait remain visible TODOs.

Regenerate the 1200 × 630 social image after editing `public/og-ye-thiha.svg`:

```sh
node scripts/generate-og.mjs
```

Navbar and footer share `site.ts`. The mobile menu uses a native modal dialog for Escape handling, focus containment, and trigger restoration. The status indicator and typing/reveal effects respect reduced motion.

The existing JetBrains Mono, Space Grotesk, and Caveat Brush fonts are now served locally as WOFF2 files in `public/fonts/`, alongside their SIL Open Font licenses. This removes the external font stylesheet request while preserving the same typography.

`public/hero-bg.webp` is a 1280px optimized version of the existing triangle/grid artwork. The original JPEG is retained in `src/assets/`. Non-Home routes load on navigation so their code does not delay the landing page.
