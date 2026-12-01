# Editing About

All profile copy, timeline entries, story chapters, skill groups, links, and metadata live in `src/data/about.ts`.

Replace the `[TODO: ...]` values with verified details. The four chapter layouts use their data records; no component changes are needed to update the copy or skill tags.

## Portrait

Add your portrait to `public/`, preferably as WebP or AVIF. Set `portrait.src` to its public path, for example `/ye-thiha.webp`. Optional `portrait.srcSet` accepts responsive variants, such as `/ye-thiha-300.webp 300w, /ye-thiha-600.webp 600w`. The strip reserves a 1:3.5 frame, converts the image to grayscale, and keeps the same dimensions if loading fails. Set `portrait.alt` to an accurate description. Leave `src: null` until the real photo is ready.

This repository uses Vite, so the page uses a native responsive image rather than Next.js APIs.

## Education and milestones

The Person schema uses `affiliation` for UIT because the supplied profile says final-year student; it does not claim graduation. Update this when your status changes. Timeline dates and achievements remain placeholders until confirmed.

## Shared gallery

`StripGallery.tsx` provides the row layout to Projects and About. About supplies inline details and opts into the scoped focus trap. Escape or Close restores the original chapter trigger. Other chapter buttons remain inside the focus scope so keyboard users can switch strips.

## Validation

Run `npm run lint`, `npx tsc -p tsconfig.app.json --noEmit`, `npm test`, and `npm run build`. Preview the production build with `npm run preview` before measuring Lighthouse. Current metadata is managed by React Helmet in the existing SPA; server prerendering remains a separate repository-wide enhancement.
