# Proposal

## Why

Caïssio is about to leave its Play Store closed test, and its only web presence is a one-line page and a privacy policy on GitHub Pages. Play's developer verification asks for a verified website, the launch plan counts on SEO and a blog to bring installs, and no competitor speaks French: a fast, well-ranked site in four languages is the cheapest install channel available now.

## What Changes

What the visitor sees and does:

- Lands on https://caissio.app in their language (French at `/`, English at `/en/`, Spanish at `/es/`, Portuguese at `/pt-br/`), with a hero that says what Caïssio does in one sentence, a phone showing the app, and a "Get it on Google Play" button visible without scrolling.
- Scrolls through the features, each told as a benefit with a real app screenshot in a phone frame, revealed by soft scroll animations: training that sticks (FSRS, whole variations), repertoire building and PGN/lichess import, the ready-made repertoires, explorer and offline Stockfish, game sync and error training, stats, cosy themes, offline and private.
- Sees what is free and what is Pro in a comparison table, with the three plans (€3.99/month, €19.99/year with a 7-day free trial, €49.99 lifetime) and the promise that daily training stays free.
- Reads a short FAQ (privacy, offline, iOS, lichess/chess.com, Pro), then a final call to action.
- Can switch language at any time, keeping the same page; reads the blog (first article: FSRS vs SM-2, why Caïssio schedules reviews the way it does) and the legal pages.
- Gets the site in light or dark following the system setting, in the app's Harbor palette with Lexend and Nunito.

Mechanism, briefly: a Nuxt site fully prerendered to plain static files that any static server can serve (the host is not chosen yet: a Raspberry Pi or a static hosting service); SEO metadata, structured data, sitemap and social images generated at build time; no tracker, no cookie, no third-party request at runtime. The current `index.html` is replaced; `/privacy.html` keeps answering (it is the URL declared in the Play Console).

Out of scope:

- A web app or any in-browser repertoire tool; accounts, newsletter, contact form, comments.
- Analytics of any kind (Cloudflare Web Analytics included); Play Console stays the only metric.
- iOS mentions beyond "Android only for now" in the FAQ; App Store badge.
- Blog articles beyond the first one (each later article is its own change).
- Pro terms of sale (Google Play's terms apply); trademark, company and DNS setup themselves.
- Hosting and deployment: host choice, domain, HTTPS, security headers, caching and redirects come in a later change; this one only guarantees a host-agnostic static output and a local way to test it.
- New app captures: this change uses the screenshots already in the app repo (`docs/store/`, FR and EN).

## Capabilities

### New Capabilities

- `landing-page`: the home page's sections, content, Free/Pro comparison, prices, FAQ and Play Store calls to action.
- `localization`: the four languages, their URLs, the language switcher, the default-language rules and the translation completeness rules.
- `seo`: per-page metadata, canonical and hreflang, structured data, sitemap, robots, social images and the performance budgets that ranking depends on.
- `visual-design`: palette, typography, light/dark themes, layout breakpoints, phone mockups and the animation rules.
- `blog`: article listing, article pages, their metadata and the first article.
- `legal-pages`: privacy policy, legal notice, the kept `/privacy.html` URL and the 404 page.
- `hosting`: the host-agnostic static output and the local commands to test it (deployment itself in a later change).

### Modified Capabilities

None (no spec exists yet).

## Impact

- Repo: a Nuxt project replaces the two hand-written HTML files; `privacy.html`'s content moves into the site, its URL kept.
- New dev dependencies: Nuxt and its official/community modules (i18n, SEO, image, content, fonts); no runtime dependency served to visitors beyond the site's own bundle.
- Assets: the app screens are cropped from the captioned store images of the app repo (`docs/store/`, FR and EN; ES and PT-BR show the English ones); fresh raw captures, ES/PT-BR and Pro screens can replace them later without changing the pages. The legal notice takes its facts from the app's About screen.
- External: none in this change; the `caissio.app` domain and the Play Console's website and privacy URLs move with the hosting change.
- App repo `docs/LAUNCH.md` and `docs/PLAY_CONSOLE.md` mention the GitHub Pages URL: to update when the site goes live.
