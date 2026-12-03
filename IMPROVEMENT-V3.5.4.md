# V3.5.4 — Seamless Header Gradient

The compact header in V3.5.3 exposed a sharp edge: the absolute blurred decorative glow remained visible at the section's clipped bottom even though the base linear gradient ended at the page background color.

Wrap the decorative glow(s) in a full-header, non-interactive, aria-hidden layer. Apply a vertical alpha mask, opaque through 15% and transparent by 90%, with both standard and WebKit properties. The base gradient and its original colors remain intact. The mask does not affect headings or controls. Applied to Karya, Berita, Prestasi, Tentang Kami, and detail pages for Karya/Berita. Kontak and Media Partner already have plain gradients ending at their page background and do not require a mask. Search has no such glow.

No existing CSS files, homepage, spacing, routes, Sanity schema, or data changed. Added source-level regression test; browser visual validation and production build remain unverified (dependencies not installed).
