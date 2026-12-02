# Editing About

All profile copy, timeline entries, story chapters, skill groups, links, and metadata live in `src/data/about.ts`.

Replace the `[TODO: ...]` values with verified details. The four chapter layouts use their data records; no component changes are needed to update the copy or skill tags.

## Portrait

The supplied portrait is optimized as `public/images/ye-thiha.jpg` (675 × 1200, 141 KB), with a smaller `ye-thiha-800.jpg` variant (450 × 800, 69 KB). Both strip images read the shared `portrait` record in `src/data/about.ts`. Its width/height describe the source image; CSS reserves the existing 1:3.5 strip, uses cover cropping, grayscale, and a subtle gradient. `objectPosition` keeps the face visible, and `srcSet` avoids serving the largest file when the smaller image is sufficient. The `sizes` values account for the extra image width needed by the tall cover crop.

Home loads the image lazily; About loads the hero portrait eagerly. Person JSON-LD references the full portrait on `yethiha.vercel.app`; the existing wide Open Graph cards remain suited to social previews. Optimized JPEGs omit the original EXIF metadata. The original file remains at its supplied path.

This repository uses Vite, so the page uses a native responsive image rather than Next.js APIs.

## Education and milestones

The Person schema uses `affiliation` for UIT because the supplied profile says final-year student; it does not claim graduation. Update this when your status changes. Timeline dates and achievements remain placeholders until confirmed.

## Shared gallery

`StripGallery.tsx` provides the row layout to Projects and About. About supplies inline details and opts into the scoped focus trap. Escape or Close restores the original chapter trigger. Other chapter buttons remain inside the focus scope so keyboard users can switch strips.

## Validation

Run `npm run lint`, `npx tsc -p tsconfig.app.json --noEmit`, `npm test`, and `npm run build`. Preview the production build with `npm run preview` before measuring Lighthouse. Current metadata is managed by React Helmet in the existing SPA; server prerendering remains a separate repository-wide enhancement.
