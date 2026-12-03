# Tasks

## 1. Project skeleton

- [x] 1.1 Scaffold Nuxt 4 (TypeScript) at the repo root, add ESLint (`@nuxt/eslint`) and `vue-tsc`, scripts `dev`, `lint`, `typecheck`, `generate`, `preview`; move the old `index.html` and `privacy.html` out of the build root (kept in git history); verify `npm run dev` serves a blank page and `npm run lint && npm run typecheck` pass
- [x] 1.2 Set Nitro preset `static`, `nuxt generate` with link crawling and trailing slashes, and a `preview` script serving `.output/public`; verify `npm run generate` writes `.output/public/index.html` and `.output/public/en/index.html`
- [x] 1.3 Add Tailwind v4 with the Harbor tokens (colors, radii 16/24, 4 px spacing, ink-tinted shadows) and the dark variables under `prefers-color-scheme` (design D3); verify on a token test page that both themes render and every text/background pair reaches 4.5:1 (contrast script or axe)
- [x] 1.4 Add `@nuxt/fonts` with Lexend and Nunito from Fontsource (latin, latin-ext, WOFF2, generated fallbacks); verify in DevTools that fonts load from the site's origin only and CLS stays 0 on reload
- [x] 1.5 Add `@nuxtjs/i18n` (fr default without prefix, en, es, pt-br as `pt-BR`, lazy JSON, no browser redirect, `baseUrl` https://caissio.app); verify `/`, `/en/`, `/es/`, `/pt-br/` render with the right `lang` attribute
- [x] 1.6 Write `scripts/check-content.mjs` (missing locale keys, French typography) and run it before `generate`; verify it fails on a deliberately missing Spanish key and a missing no-break space, then passes once fixed
- [x] 1.7 Measure the JS sent to the home page (gzipped) and record it in the PR description (2026-12-03: 131 KB, baseline ≈ 110 KB, design risks); verify it stays at or under 140 KB

## 2. Layout, design system and motion

- [x] 2.1 Build the header (logo from the app's `docs/design/app-icon.svg`, nav, language switcher, compact Download button) and the footer (logo, badge, switcher, blog, privacy, legal, copyright, not-affiliated line); verify at 320, 375, 768, 1024 and 1440 px with no horizontal scroll and a visible focus ring on every control
- [x] 2.2 Add the Play Store link helper (locale `hl`, placement referrer, design D7) and the official badges for the four languages, self-hosted; verify each placement's URL in the generated HTML and the badge language per page
- [x] 2.3 Build the CSS phone frame and the screenshot component (bars cut `[125, 2195)`, `<NuxtPicture>` AVIF/WebP/PNG, widths 280–720, localized alt, per-shot English fallback); verify one screenshot's markup carries `alt`, `width`, `height`, `loading="lazy"`, `srcset`
- [x] 2.4 Implement reveals with the `v-reveal` IntersectionObserver directive and parallax with CSS scroll-driven animations, and the reduced-motion rules (design D4); verify in Chrome and Firefox that sections animate within 700 ms, that with JS disabled every section is visible, and that with reduced motion nothing translates
- [x] 2.5 Add the always-available download button (design D8: header button ≥ 768 px, bottom floating bar below, hidden while the final CTA or footer badge shows, bottom room kept); verify at 375 px and 1440 px on the home page, an article and a legal page, and with JS disabled that the header button shows
- [x] 2.6 Add the language banner on `/` (browser language among en/es/pt, dismissal in local storage); verify with an English browser that the banner shows, links to `/en/`, stays dismissed after reload, and that no redirect happens

## 3. Screenshots

- [x] 3.1 Write `scripts/import-screens.mjs` cropping the app repo's `docs/store/{fr,en}-{1..7}.png` (single shots at (140, 340, 800 × 1533), themes fan below its caption) into `public/screens/<locale>/` (home, learn, tree, rep, stats, game, themes), design D5; verify the 14 files exist at the expected sizes and show no caption or background edge

## 4. Home page

- [x] 4.1 Write the French copy in `i18n/locales/fr.json` from the app's `docs/store-listing.md` (hero, trust strip, features, comparison, plans, FAQ, final CTA), checking every claim against the app repo (quotas 100/100, 12 repertoires, 16 themes, 4 free palettes, nine Pro features); verify `check-content` passes and the SEO keywords of spec `seo` appear in the visible text
- [x] 4.2 Write the EN, ES and PT-BR copy natively from the store listing's matching sections; verify `check-content` passes with all keys present
- [x] 4.3 Build the hero (h1, subtitle ≤ 160 chars, badge, free/no account/no ads/offline line, phone with cross-fading screens, pointer tilt, floating cards); verify at 375 × 667 and 1440 × 900 that h1, subtitle and badge are above the fold and the hero image loads eagerly with high priority
- [x] 4.4 Build the trust strip and the feature sections (alternating text/phone, Pro tags); verify every feature of spec `landing-page` is present with its screenshot and no rating or install count appears
- [x] 4.5 Build the Free/Pro comparison and the plans block from `app.config.ts` (yearly highlighted with "7 days free" and "−58 %", locale price formats, VAT and Google Play note); verify `19,99 €` on `/` and `€19.99` on `/en/`, and that each plan links to the store with campaign `plans`
- [x] 4.6 Build the FAQ with native `<details>`/`<summary>` and the final CTA; verify the answers open with JavaScript disabled

## 5. SEO

- [x] 5.1 Add `@nuxtjs/seo`; set per-page titles (≤ 60 chars) and descriptions (120–160 chars) in each language, canonical with trailing slash and hreflang including `x-default`; verify with a script over `.output/public` that titles and descriptions are unique and within limits, and that each page lists its alternates
- [x] 5.2 Add JSON-LD (SoftwareApplication with offers, Organization, WebSite, FAQPage on the home page); verify the home page in Google's Rich Results Test and the Schema.org validator with no error
- [x] 5.3 Generate the OG images at prerender (home per language, one per article, 1200 × 630); verify the generated files' size and their `og:image` tags
- [x] 5.4 Configure sitemap (i18n alternates, lastmod, 404 and `/privacy.html` excluded) and robots.txt; verify `/sitemap.xml` lists all pages in the four languages and `robots.txt` points to it

## 6. Legal pages

- [x] 6.1 Port the privacy policy to `/privacy/` in the four languages with the website section (no cookie, no third party), keeping every commitment of the current French and English text; verify section by section against the old `privacy.html`
- [x] 6.2 Write the legal notice at `/legal/` from the app's About screen facts kept in `app.config.ts` (publisher, e-mail, GPL v3 and source offer, piece set notice, not-affiliated), host section hidden while no host is set; verify in the four languages
- [x] 6.3 Add the `/privacy.html` refresh page (design D9) and the localized 404 page (`noindex`, home link, badge, written as `404.html`); verify on `npm run preview` that `/privacy.html` lands on `/privacy/` and `/en/nothing/` shows the 404 page

## 7. Blog

- [x] 7.1 Add `@nuxt/content` with one collection per locale and the front-matter schema (title, description, date, updated, cover, translationKey); build the listing (newest first, reading time, "articles coming" state linking to English) and the article page (h1, date, body, Play Store card with campaign `blog-<slug>`, other articles, BlogPosting and BreadcrumbList JSON-LD, translation-aware switcher and hreflang); verify with a sample article in FR and EN, and that the switcher on a FR-only article sends Spanish visitors to `/es/blog/`
- [x] 7.2 Write the FSRS vs SM-2 article in French then English (design D10), figures sourced from the public FSRS benchmark (dated) and `docs/srs-simulation.md`, diagrams checked with a chess library or lichess; verify every number in the text has its source named and both versions link to each other
- [x] 7.3 Remove the sample article; verify the sitemap lists only real articles

## 8. Local test and docs

- [x] 8.1 Document in `README.md` the stack, `npm run dev` and `npm run preview`, where copy, prices, legal facts and screenshots live and which app-repo files they mirror; verify each documented command runs as written

## 9. Final checks

- [x] 9.1 `npm run lint`, `npm run typecheck` and `npm run generate` green
- [x] 9.2 Lighthouse mobile ≥ 95 in every category on `/`, `/en/`, `/es/`, `/pt-br/` (served by `npm run preview`), with LCP < 2.0 s, CLS < 0.05, TBT < 150 ms and home-page JS ≤ 140 KB gzipped
- [x] 9.3 Every page type (home, blog listing, article, privacy, legal, 404) checked in a browser at 375 px and 1440 px, light and dark, with reduced motion on and off, and the network panel showing no third-party request

## 10. Corrections from the 2026-12-03 verification

- [x] 10.1 Plans: buttons on one line and aligned at the bottom of every card, plan grid widened; "Recommended" in place of "Most popular" (unprovable before launch) in the four languages; verified at 375 and 1440 px
- [x] 10.2 Download bar: move the `html.sticky-bar-mode` rules from scoped styles to `main.css` (the scoped compile hid `<html>` below 768 px) and keep the bar's room as footer padding (design D8); verified at 375 px on home, article, legal and 404, the 404 badge now tracked
- [x] 10.3 Language switcher and hreflang of articles: `experimental.strictSeo`, `useLocaleHead` removed from the layout, shared `useArticleTranslations` (design D2); verified in the prerendered HTML that the French article links Español/Português to `/es/blog/` and `/pt-br/blog/` and declares only fr, en and x-default
- [x] 10.4 Titles: bare page titles, " | Caïssio" added once by `nuxt-seo-utils`; descriptions over 160 characters shortened (fr and es home, es privacy); pt-BR legal notice titled "Informações legais" so no two titles repeat; verified with the audit script over `.output/public` (18 indexable pages)
- [x] 10.5 Add the root `tsconfig.json` referencing `.nuxt/tsconfig.*.json` so `nuxt typecheck` checks the project; fix the locale typing it revealed; verified `npm run typecheck` green
- [x] 10.6 Hero screenshot: `fetchpriority="high"` on the `<img>` (it was on `<picture>`); verified in the generated HTML
- [x] 10.7 Hero phone sharpness (design D4, spec visual-design "Hero phone stays sharp"): flat tilt without `preserve-3d`, `requestAnimationFrame` easing, `will-change` only while hovered; verify in Chrome and Firefox at 1440 px that the screenshot text stays crisp while the pointer moves and at rest, with no flicker during the cross-fade
- [x] 10.8 Root canonical with its trailing slash: `/` declares `https://caissio.app/` as canonical, `og:url` and `fr`/`x-default` alternates (strictSeo currently writes `https://caissio.app`); verify in the generated `index.html` and the audit script
- [x] 10.9 Blog listing shows a cover only when the article has one (spec blog); verify `/blog/` with the FSRS article, which has none

## Workflow follow-up

- Hosting change: choose the host, put the output online at `caissio.app`, HTTPS, security headers, caching, `/privacy.html` as a 301, legal notice host section, Play Console URLs and the app repo's `docs/LAUNCH.md` and `docs/PLAY_CONSOLE.md`.
- Replace the cropped screens with raw captures (ES, PT-BR, Pro screens) when available.
- Archive the change before the feature commit, so specs and code land together.
