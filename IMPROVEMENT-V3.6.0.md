# V3.6.0 — Bilingual Interface (ID / EN)

- Compact native language dropdown with Globe and ChevronDown; label shows ID or EN. It is placed beside the desktop registration button and mobile hamburger.
- Indonesian is the default. A `riset-language` cookie stores the selected language for one year (SameSite=Lax, Secure on HTTPS). The root layout and search page read the cookie server-side; a client context updates translated labels and refreshes server-rendered content. No translation API or new dependency is required.
- `src/lib/i18n/dictionary.mjs` contains the manually maintained interface translations. Unknown labels fall back to their original text. The root HTML language and date display follow the selected language. Administrative content remains unchanged.
- Navbar, announcement labels, homepage, organizational profile/history/vision/mission, list pages, detail navigation, search, footer, loading and ordinary errors have translated interface strings. Public publication titles, excerpts, PortableText contents, names, achievement titles, URLs and Sanity documents are unchanged. The catastrophic global error fallback remains Indonesian. Unknown CMS labels are not automatically translated.
- Main public page metadata follows the preference; original article metadata and canonical URLs remain. There are no separate indexable English URLs or hreflang pages.
- Navbar uses a 1280px breakpoint, 1320px maximum width, and slightly narrower desktop menu gap to fit the dropdown. Existing five CSS files are byte-identical, and the homepage order and Sanity code are unchanged. Noto Sans is retained.
- Reading a cookie in the root layout means public pages are rendered per request rather than fully statically cached; existing Sanity data fetch caching/revalidation is unchanged. Actual performance impact needs measurement.

## Verification

34/34 node tests pass (29 previous + 5 i18n tests); 88 source TS/TSX files parsed without syntax diagnostics. No full TypeScript typecheck, production build, lint, live Sanity connection, or browser interaction test was performed because project dependencies are not installed in this environment. Run `npm run check` on the local installation before deploying. In particular verify desktop/mobile navbar, refresh, navigation, search query, and original Indonesian publication contents with both locale settings.

## Installation

Apply the patch at the project root, or use the complete ZIP and restore the existing `.env.local`. No CMS schema changes or migration. No additional package required. Run `npm run typecheck`, `npm test`, `npm run build`, then `npm run dev` for visual inspection.
