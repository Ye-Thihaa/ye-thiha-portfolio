# Navigation and theme

`src/components/Navbar.tsx` uses only the text wordmark, a shared Framer Motion underline, and the links from `src/data/site.ts`. The wordmark aligns with the Home content gutter at each breakpoint. The header is transparent at the top, gains a translucent surface after 24px, and hides on downward scrolling past 96px. Upward scrolling or keyboard focus reveals it. Header heights are fixed at 72px and 64px, independent of document flow.

Below 768px the navigation opens as a native modal dialog. The browser traps focus and handles Escape and trigger restoration; the component locks body scrolling and closes on location changes or a desktop resize. No single-page section anchors appear in the navigation, so active states follow routes; project hashes keep Projects active.

`ThemeToggle.tsx` renders a 56 × 28px native button with switch semantics and a 22px sliding thumb. Native button behavior supports Space and Enter. `next-themes` defaults to the system preference and persists user choices. The head script applies that preference before the first paint. Unsupported View Transitions use a 200ms color crossfade; reduced motion applies the new theme instantly.

Semantic colors live in `src/styles/theme.css`: off-white `#f6f5f2`, ink `#111`, and secondary text `#5c5a54` for light mode; near-black `#080808`, ink `#f1f1ef`, and secondary text `#aaa` for dark mode. Home, About, project captions and details, shell, footer, and focus indicators share these variables. Poster illustrations retain their own artwork colors in either theme.

Contact now lives at `/contact`. React Router replaces legacy `/appointment` visits while preserving query strings and hashes. `vercel.json` also configures a permanent deployment redirect. The Contact page canonical URL and sitemap use the new path.
