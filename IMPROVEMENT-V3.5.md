# V3.5 — Smart Content Highlight

## Changes
- Orange announcement bar inside fixed navigation, 40px tall, with clickable publication titles, fade rotation every 5 seconds by default, previous/next, pause, dismiss, hover/focus pause, and reduced-motion support.
- The spacer and mobile menu use the same header height (75px plus 40px only when the bar is visible).
- Orange dots on existing Karya and Berita links (desktop/mobile), and BARU badges over shared publication card thumbnails. Badge uses the existing card accent and does not affect grid size or section count.
- Primary hero CTA text and inherited arrow color override to white, without changing any existing CSS rules.
- Original homepage source, existing three CSS files and accent-cycle source remain byte-identical to V3.4. Only new AnnouncementBar.module.css was added.

## Publication dates
- In all five content schemas, optional `publishedAt` (Tanggal publikasi website) is preferred. Existing documents fall back to `sortDate`, then `date` (ISO YYYY-MM-DD or Indonesian day/month/year).
- Publication age is counted in Asia/Jakarta calendar days. Day 0 through day 7 qualifies for badge/dot; day 0 through day 30 qualifies for the announcement. Future or invalid dates are excluded. Editing a document does not reset its age. Published perspective and explicit draft exclusion are used.
- Highlight metadata is cached for 60 seconds and tagged `content` for the existing webhook. The server sends only recent candidates, and the browser checks expiry every minute. Newly published content is picked up on a fresh page load after cache revalidation; there is no live polling or push subscription. For same-day items, link order breaks ties deterministically. A dismissed bar stays hidden until a full reload.

## Sanity CMS
Open /admin → Pengaturan Website → Smart Content Highlight, then publish settings. Defaults work even if the fields are not filled: active, 30 days, 7 days, 5 publications, 5 seconds. Disabling the announcement does not disable badges/dots. No data migration necessary; fill Tanggal publikasi website when the existing date differs from actual publication day. If using an externally hosted Sanity Studio, deploy the updated schemas there too. Custom manually pinned announcements are not included in this release.

## Verification
- 19/19 Node tests passed (including date boundaries, legacy date parsing, settings, links, homepage order and header offset static checks).
- 84 TS/TSX source files parsed without syntax diagnostics using globally installed TypeScript. This is not a full typecheck.
- Existing CSS, accent cycle and homepage source byte-identical to V3.4.
- Full typecheck, ESLint, Next production build, live Sanity and visual browser/mobile testing remain unverified because dependencies are not installed in the local environment. Run `npm ci` then `npm run check` on your machine with Node 22 and the existing environment variables. White text on existing bright orange has lower contrast than the old dark text; this is the requested visual override.
