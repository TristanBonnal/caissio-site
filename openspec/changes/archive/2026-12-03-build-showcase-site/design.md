# Design

## Context

The repo holds two hand-written HTML files (`index.html`, `privacy.html`) served by GitHub Pages; `privacy.html` is the URL declared in the Play Console. The app repo (`/var/www/html/caissio`) is the source of truth for copy and claims: `docs/store-listing.md` (store copy in the four languages), `openspec/specs/pro-subscription/spec.md` (Free/Pro split, quotas, prices), `lib/core/theme/palette.dart` (Harbor), `assets/fonts/` (Lexend, Nunito), `tool/logo/` (logo geometry), `docs/store/` (captioned 1080 × 1920 screenshots, FR and EN only) and `tool/store_graphics.py`, which builds them from raw 1080 × 2340 phone captures by cutting rows `[125, 2195)`. The raw captures themselves are not in either repo. Requirements live in the specs of this change; motivation in proposal.md.

## Goals / Non-Goals

**Goals:**
- One stack for the site and its blog, fully prerendered, deployable by a `git push`.
- Copy maintained as data (locale files, Markdown), so a later change edits text without touching components.
- Meet the specs' budgets (Lighthouse ≥ 95, ≤ 140 KB JS gz on the home page, no third-party request).

**Non-Goals:**
- A CMS or any editing UI; content changes go through git.
- Sharing code with the Flutter app (the palette and copy are copied, with their source noted).

## Decisions

### D1. Nuxt 4 in static generation, Nitro `static` preset
`nuxt generate` prerenders every route (crawled from links, plus the blog routes listed from content) as `<path>/index.html` into `.output/public`, servable by nginx on a Raspberry Pi or any static host. Nothing host-specific (`_headers`, `_redirects`, Functions) is relied on; headers and redirects come with the hosting change.
- Rejected: Astro — lighter by default (zero JS islands), but the user asked for Vue/Nuxt, and Nuxt's modules cover i18n, sitemap, schema.org, OG images and content in one config. Nuxt SSR — no page needs runtime data, and it would tie the site to a Node server. Vite + Vue SPA with a prerender plugin — rebuilds what Nuxt's modules already do.

### D2. Modules, reused rather than written
- `@nuxtjs/i18n`: strategy `prefix_except_default`, locales `fr` (default), `en`, `es`, `pt-br` (language `pt-BR`), lazy-loaded JSON messages, `detectBrowserLanguage: false` (no redirect; the root banner is a small client component reading `navigator.languages`), `baseUrl: https://caissio.app` for canonical and hreflang. `trailingSlash: true` and `experimental.strictSeo`: the module itself writes `lang`, canonical, hreflang and `og:locale` (so `useLocaleHead` is not used), and a language whose version of the page does not exist gets no alternate and an empty `switchLocalePath`. An article's translations come from one `useArticleTranslations` composable whose `useAsyncData` key is shared by the article page and the language switcher, so the switcher in the prerendered header already links to the right pages.
- The `@nuxtjs/seo` modules installed one by one (`@nuxtjs/sitemap`, `@nuxtjs/robots`, `nuxt-schema-org`, `nuxt-seo-utils`, `nuxt-og-image`), since the `@nuxtjs/seo` bundle's submodules did not resolve: per-page `useSeoMeta` with a bare title, `nuxt-seo-utils` appending " | Caïssio"; JSON-LD with `defineSoftwareApp`, `defineWebSite`, `defineWebPage`, `defineQuestion`, `defineArticle`, `defineBreadcrumb` and the Organization identity; sitemap with i18n alternates; OG images rendered with Satori at prerender only (zero runtime).
- `@nuxt/content` v3: blog articles in `content/blog/<locale>/<slug>.md`, one collection per locale, a shared `translationKey` front-matter field linking translations; queries run at prerender and reach the client through payload files, never the client-side SQLite.
- `@nuxt/image` with the `ipx` provider at generate time (images written as static files): AVIF + WebP + PNG fallback via `<NuxtPicture>`, widths 280/360/560/720 for phone shots.
- `@nuxt/fonts` with Fontsource (Lexend, Nunito, latin + latin-ext, WOFF2), self-hosted under `/_fonts/`, fallback metrics generated (no layout shift on swap). Same families and OFL license as the app's bundled TTFs.
- Tailwind CSS v4 (`@tailwindcss/vite`) with the Harbor palette, radii, spacing and shadows declared once as `@theme` tokens; dark theme as CSS variables under `@media (prefers-color-scheme: dark)`.
- Rejected: hand-written sitemap/JSON-LD (error-prone, no i18n alternates); Google Fonts (third-party request, breaks the privacy promise); UnoCSS (equivalent, Tailwind better known for later edits).

### D3. Dark mode in CSS only
The theme follows `prefers-color-scheme` through CSS custom properties; no toggle, so no inline script and no flash. Dark tones derive from Harbor: ink #0F3040 darkened as background, surface and text from the light background tones, accents from soft/highlight, each pair checked at 4.5:1. In the light theme the highlight used as text is darkened from #A56F63 to #87544a so it reaches 4.5:1 on the surface tone too.
- Rejected: `@nuxtjs/color-mode` with a toggle — needs a blocking inline script (CSP hash, flash risk) for a choice the system already makes.

### D4. Motion: CSS first, one small JS helper, no animation library on the critical path
- Section reveals use a client-only `v-reveal` directive: once the page is interactive, it hides only the elements still below the fold, then an `IntersectionObserver` fades and slides each one in (500 ms, staggers included so the last element settles within 700 ms) when it first enters the viewport. Content is visible in the HTML, so without JS nothing stays hidden, and above-the-fold content never flashes. Under reduced motion the directive does nothing.
- Why not scroll-driven reveals: tying opacity to scroll position leaves a section half-faded while the reader stops on it; a one-shot reveal finishes in time whatever the scroll speed.
- Hero: the phone tilts slightly toward the pointer (desktop, max 6°), its screen cross-fades between three screenshots (4.5 s each, 13.5 s cycle), and two floating cards taken from the app (memory "90 %", streak "11") drift a few pixels; all transform/opacity, all paused when off-screen and under reduced motion.
- Hero sharpness: the tilt is a flat `rotateX/rotateY` with perspective on the phone itself, never `transform-style: preserve-3d`, so the stacked screens share one flat stacking context and cannot z-fight (flicker); the angle follows the pointer through a `requestAnimationFrame` easing, not a CSS transition re-targeted on every `pointermove` (judder); `will-change: transform` is set only while the pointer is over the hero, so at rest the phone is re-rasterized at full resolution and looks as sharp as a static image (blur).
- Feature phones: parallax of ±20 px via CSS scroll-driven animations (`animation-timeline: view()`) inside `@supports` and `prefers-reduced-motion: no-preference`; no fallback, the phones simply stay still.
- Rejected: GSAP/ScrollTrigger (≈ 40 KB, heavier than the need); `motion-v` components (pulls a runtime into every page for effects CSS can do); Lenis smooth scrolling (hijacks native scrolling, hurts accessibility and INP).

### D5. Screenshots: cropped from the app's store images for now
The app repo's `docs/store/{fr,en}-{1..7}.png` (1080 × 1920) were built by `tool/store_graphics.py`: each single shot is the raw capture minus its bars, scaled to 800 px wide and pasted at (140, 340) with 44 px rounded corners, under a caption. A build-time script (`scripts/import-screens.mjs`, sharp) crops the rectangle (140, 340, 800 × 1533) into `public/screens/<locale>/<name>.png` (home, learn, tree, rep, stats, game) and, for the themes fan (shot 7), the area below the caption. The site's phone frame clips the rounded corners. ES and PT-BR fall back to English per shot.
Feature ↔ shot: training → home, learning → learn, repertoire tree and explorer → tree, chapters and import → rep, stats → stats, games and errors → game, themes → themes fan. Ready-made repertoires and offline/private get icon cards.
- Later: raw 1080 × 2340 captures (incl. ES, PT-BR, paywall, explorer, Stockfish) drop into the same folder with the same names, cut at rows `[125, 2195)`, at full resolution.
- Rejected: the captioned store images as-is (captions duplicate the site's titles); mock UIs redrawn in HTML (drift from the real app, misleading).

### D6. Copy as data, checked at build
- Pages read every string from `i18n/locales/<locale>.json`; French copy derives from `docs/store-listing.md` and is rewritten for the web (longer benefit sentences, SEO keywords), then translated natively in EN, ES, PT-BR.
- A `scripts/check-content.mjs` run before `nuxt generate` fails on a key missing in any locale and on French typography faults (missing no-break space before `: ; ! ?` or inside « »).
- Legal facts (publisher, e-mail, license, source offer) live in `app.config.ts`, copied from the app's About screen ARB strings; the host entry is empty until the hosting change, and the legal notice hides its host section while it is.
- Prices live in one `app.config.ts` entry (`19.99`, `3.99`, `49.99`, EUR, trial 7 days, saving 58 %), formatted by `Intl.NumberFormat` per locale; the Free/Pro lines live in one list mirrored from the app's pro-subscription spec, with its source noted.
- Rejected: copy hard-coded in components (four languages make it unmaintainable); a translation service (no machine-literal copy, see context).

### D7. Play Store links built in one place
A single helper builds the store URL from the locale and the placement (`hero`, `header`, `sticky`, `features`, `plans`, `final`, `footer`, `blog-<slug>`, `404`): `https://play.google.com/store/apps/details?id=fr.tristan.caissio&hl=<lang>&referrer=<url-encoded utm_source=caissio.app&utm_medium=site&utm_campaign=<placement>>`. Play Console's acquisition report reads the referrer without any tracker on the site. Official badges (SVG, per language) from Google's badge generator, self-hosted; Google's badge guidelines respected (minimum size, clear space, no recolor).

### D8. Always-available download button
One client component watches the hero badge, the final call to action and the footer badge with `IntersectionObserver`: at 768 px and wider it reveals the header's compact button; below, it slides a bottom bar in (transform only) and the page keeps a bottom padding equal to the bar's height so nothing is hidden. Without JavaScript the header button is always shown (the default state in the HTML), so the button stays reachable. The `html.sticky-bar-mode` rules live in `main.css`: in a scoped style, Vue compiles `:global(html.sticky-bar-mode) .x` to `html.sticky-bar-mode` alone, which hid the whole page. The room kept for the bar is a bottom padding on the footer, so no empty strip shows below it.
- Rejected: a permanently fixed bottom bar (competes with the hero badge on first view); a floating round button (less legible than the official badge wording).

### D9. `/privacy.html` without server redirects
A prerendered page at `/privacy.html` with `<meta http-equiv="refresh" content="0; url=/privacy/">`, a canonical to `/privacy/` and a visible link, `noindex`. Works on any static server; replaced by a 301 once the host is chosen.

### D10. Blog article 1 (FSRS vs SM-2)
Written in French and English (Spanish and Portuguese later; their listing then links to the English articles), slug `fsrs-vs-sm-2`. Figures: the public FSRS benchmark (open-spaced-repetition `srs-benchmark`), whose README has no SM-2 row: the means for FSRS-6 fitted, FSRS-6 default and SM-2 are computed from its per-user result files (`FSRS-6-short`, `FSRS-6-default-short`, `SM2-short`, 9,999 users, retrieved 2026-12-03; the computed FSRS-6 row matches the README exactly), with the share of users where FSRS-6 beats SM-2 (99.6 %, matching Expertium's write-up). The app's `docs/srs-simulation.md` section 4 gives the cost of each target retention (85, 90, 95 %) with whole variations. The article's app facts (FSRS-6, retention 90 % adjustable 80–99 %, parameter fit offered from 640 reviews and adopted only if it predicts the most recent fifth better) come from the app's code. No chess diagram in this article.

## Risks / Trade-offs

- [Nuxt + vue-i18n baseline is heavy] → measured on 2026-12-03: 131 KB of JS gzipped on the home page, of which about 110 KB is the Nuxt, Vue, vue-router, unhead and vue-i18n baseline; the budget is set at 140 KB, with Lighthouse ≥ 95 and TBT < 150 ms as the real guards. Re-measured after the verification fixes: 137.7 KB (gzip of the 7 script files; Lighthouse counts 142.1 KB transferred, headers included), Lighthouse mobile 99–100 on the four home pages. Dropping the vue-i18n message compiler was tried and rejected: messages reach the client uncompiled, so interpolated strings ("−{percent} %") broke at hydration. If the budget is exceeded later: `noScripts` route rules for the legal pages, then server islands for the static home sections.
- [Cropped store images are 800 px wide, below the raw 1080 px] → enough for phone frames rendered ≤ 360 CSS px at 2× DPR; replaced by raw captures later without code change.
- [Prices drift from the Play Console] → one config entry, noted in the app repo's `docs/LAUNCH.md` as a place to update with any price change.
- [Feature claims drift from the app] → the Free/Pro list and trust facts carry a comment naming their app-repo source; any app change to `pro-subscription` gets a site change.
- [Scroll-driven animations unsupported in some browsers] → only the feature phones' parallax uses them, and those phones simply stay still; reveals rely on `IntersectionObserver`, supported everywhere.
- [The Play Store listing is not public while the app is in closed test] → the store link answers 404 to non-testers until production release; the site goes live with or after the release.

## Migration Plan

Nothing is deployed by this change. Test locally with `npm run dev` (hot reload) or `npm run preview` (build then serve `.output/public`). The hosting change will put the output online, point `caissio.app` at it, turn `/privacy.html` into a 301, and update the Play Console URLs and the app repo's `docs/LAUNCH.md` and `docs/PLAY_CONSOLE.md`.

## Open Questions

- Host (Raspberry Pi with nginx or a static host): decided in the hosting change; it fills the legal notice's host section.
