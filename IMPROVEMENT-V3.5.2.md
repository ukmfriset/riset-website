# V3.5.2 — Slug & Routing Fix

- Shared URL builder encodes the original stored slug for news and four work categories, including card lists, search, related items, highlights, homepage, RSS and sitemap.
- Detail routing tries literal and decoded slugs, then unique normalized matches or saved aliases within the same category. Ambiguous matches return not found rather than selecting the wrong article. Canonical redirects use the current stored slug.
- Sanity Generate produces lowercase ASCII slugs with hyphens, max 200 characters. Manual entries are validated. Sanity's built-in slug uniqueness validation is retained. Existing data is not mutated.
- Optional `slugAliases` field: before changing a published slug, copy the original value here. Arbitrarily renamed slugs require this mapping. Case/punctuation-only changes can resolve through unique normalization without aliases. Existing invalid slugs can still be read, but must be corrected when republishing.
- Nasi Boran: recommended slug `nasi-boran-khas-lamongan-kuliner-tradisional-yang-menjadi-identitas-daerah`. Keep the original in Slug lama (opsional) before publishing the new value. No title changes needed.
- Existing content cache uses 60-second revalidation and existing content webhook tags; no cache configuration change. On-demand refresh depends on configured webhook.
- No CSS, color, component design, or homepage section changes.

## Install
Copy existing `.env.local` into extracted project, run `npm ci`, `npm run check`, `npm run dev`. Deploy updated Sanity Studio with the app (or separately if hosted separately). Publish any desired slug corrections in Studio.

## Verification
26 local Node tests passed; 85 TS/TSX files parsed with no syntax errors. No full typecheck, production build, browser routing, or live Sanity test performed (dependencies and live CMS configuration unavailable). Tests exercise helpers and source invariants, not a live route. The exact cause of the reported live 404 remains unverified. Legacy paths that cannot reach Next.js routing (e.g. raw slash or fragment) may require explicit redirects or manual correction.
