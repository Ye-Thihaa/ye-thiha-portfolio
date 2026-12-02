# Home content

Edit profile branding, email, navigation, proof values, and the Prologue teaser in `src/data/site.ts`. The proof strip contains the supplied 40+ projects shipped and 20+ teams & collaborations; there is no count-up animation, only the existing reveal.

The featured gallery reads `src/data/projects.ts` directly. Its order follows the chapter numbers: SwarmLens, DevHabit, Fusion 11, KeyBurm, Exam Room Generator. Clicking a poster opens `/projects#project=<slug>`.

The portrait and grouped skills come from `src/data/about.ts`, keeping them in sync with About. Supply WebP/AVIF portrait files and an optional responsive `srcSet` there. Image dimensions and the typing line reserve their layout space. This Vite app uses native responsive images rather than Next.js image APIs.

The Home service cards, service panels, and Contact dropdown all read `src/data/services.ts`. Home links open `/services#<slug>`; service quote links prefill `/contact?type=project&service=<slug>`. Confirm draft delivery ranges, project-specific tools, and support terms in that file before publication. The portrait is the only remaining visible Home TODO.

Automation lists n8n and links to `/services#chatbot-automation` until its project slugs are supplied. The typewriter reserves space with an invisible, aria-hidden copy and supplies one screen-reader-only label; only the animated copy is visible.

Regenerate the 1200 × 630 social image after editing `public/og-ye-thiha.svg`:

```sh
node scripts/generate-og.mjs
```

Navbar and footer share `site.ts`. The mobile menu uses a native modal dialog for Escape handling, focus containment, and trigger restoration. The status indicator and typing/reveal effects respect reduced motion.

The existing JetBrains Mono, Space Grotesk, and Caveat Brush fonts are now served locally as WOFF2 files in `public/fonts/`, alongside their SIL Open Font licenses. This removes the external font stylesheet request while preserving the same typography.

`public/hero-bg.webp` is a 1280px optimized version of the existing triangle/grid artwork. The original JPEG is retained in `src/assets/`. Non-Home routes load on navigation so their code does not delay the landing page.
