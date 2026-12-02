# Site icons and wordmark

The navbar, mobile menu, footer, and loading screen use text branding only. The retired Y components and old Android icons are removed. Favicons and social cards use the outlined JetBrains Mono Y with a small gray dot.

Run `node scripts/generate-brand-assets.mjs` to regenerate the adaptive `public/icon.svg`, 16/32/48-frame ICO, PNG fallbacks, opaque padded Apple icon, 192/512 icons, maskable 512 icon, and 1200×630 main social card. The generator uses the existing local font files and dependencies; all lettering in the generated SVGs is paths.

`index.html` links the SVG, ICO, PNG fallback, Apple icon, and manifest. Its two theme-color tags and the SVG's media queries follow the browser's color scheme. Raster icons use the dark design. The website's persisted theme switch remains independent of browser chrome preferences.

The maskable mark sits inside the central safe area on an opaque full-bleed background. Apple artwork includes padding on an opaque canvas. Verify actual Add to Home Screen behavior on an iOS or Android device after deployment; desktop asset previews cannot certify launcher behavior.

The existing Space Grotesk body font and 72/64px scrolling header behavior are retained intentionally; this update changes only branding assets and gutter alignment.

Hard-refresh with Ctrl+Shift+R after deployment because browsers cache favicons. If an installed home-screen shortcut retains the previous artwork, remove it and add it again.
