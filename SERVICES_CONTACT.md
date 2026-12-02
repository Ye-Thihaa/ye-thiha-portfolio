# Services and Contact

## Content

Edit offer records, descriptions, proposed tools, timelines, process descriptions, and FAQ answers in `src/data/services.ts`. Home, Services, Contact, validation, and Services metadata use this shared source. The four slugs are `web-services`, `mobile-apps`, `chatbot-automation`, and `seo-maintenance`. `/services#<slug>` opens the matching panel; closing clears the hash and restores its trigger. Slugs also drive the service dropdown and `/contact?type=project&service=<slug>` links. All unconfirmed claims remain TODOs. Edit response time and booking details in `src/data/contact.ts`; `VITE_BOOKING_URL` can also supply a real HTTPS booking link.

`StripGallery` provides desktop expansion, focus containment, Escape handling, and trigger restoration. On screens below 768px, service strips open a native full-screen dialog with body scroll locked. The process rail snaps horizontally on small screens. FAQs use native keyboard-accessible details/summary controls.

## Delivery setup

The default delivery provider is Resend. The endpoint is implemented in `server/contact.ts`, exposed by `api/contact.ts` on Vercel and a Vite middleware locally. Frontend code only calls `/api/contact`; server credentials never use a `VITE_` prefix or enter the frontend bundle.

1. Copy `.env.example` to ignored `.env.local` and set `RESEND_API_KEY` and `CONTACT_FROM` using a verified Resend sender. `CONTACT_TO` defaults to the existing portfolio email. Set the same server variables in Vercel for deployment.
2. Restart the dev server after changing environment values.
3. For production, set `CONTACT_ALLOWED_ORIGIN` to the exact site origin. Multiple trusted origins may be comma-separated.
4. To enable Turnstile, configure **both** `VITE_TURNSTILE_SITE_KEY` and server-only `TURNSTILE_SECRET_KEY`. Register the deployment and local hostnames with Cloudflare. The server validates success, hostname, and the `contact` action. An incomplete key pair fails closed.
5. Confirm the response-time copy, booking link, service offers, deliverables, timelines, and FAQ answers.

No message is sent during automated tests. Tests replace the provider with a stub. With no provider credentials, the local endpoint reports unavailable and the UI offers a direct email link; it never reports a successful delivery for a real submission. A honeypot silently discards bot submissions. Origin validation, payload limits, schema validation, and optional Turnstile run before Resend. Resend idempotency keys make retries of the same submission safe. Apply deployment-level rate limits as appropriate; there is no shared rate-limit store in this repository.

The sender/recipient are server-controlled. Visitor email is the reply-to address. Project and job payloads use separate schemas. No form content or secrets are logged. Messages are transmitted only when a visitor explicitly submits; provider storage and retention follow the configured account's policies.

API references: [Resend Send Email](https://resend.com/docs/api-reference/emails/send-email), [Turnstile server verification](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/).

## Metadata and verification

`npm run build` generates `/services/index.html` and `/contact/index.html` with initial document titles, canonical links, descriptions, and social cards. The React pages manage the same metadata during navigation. The Vercel rewrites preserve the API route and direct these two paths to their generated HTML files. The prior `/appointment` redirect remains in place.

Run `node scripts/generate-og.mjs` to regenerate the 1200 × 630 PNG social cards from their SVG sources. Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` before publication.
