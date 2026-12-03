# V3.5.12 — Noto Sans Typography

- Replace IBM Plex Sans with Noto Sans, using the existing Google Fonts loading mechanism with variable weights 100–900 and italic.
- Use Noto Sans for the decorative quote, global error and native form controls.
- Preserve all color tokens, gradients, font sizes and weights, layouts and routing.
- Sanity Studio retains its own internal UI typography. Logos and embedded media are unchanged.
- Font loading requires access to Google Fonts; sans-serif is the fallback.
- Production build and visual checks require the project dependencies and live browser.
