# Proposal

## Why

An audit of the live site on 2026-12-08 (server logs, built output, GitHub settings) found that the SEO setup is sound, apart from three faults that work against a five-day-old domain:

- GitHub Pages still publishes the whole public repository at `https://tristanbonnal.github.io/caissio-site/`. Jekyll renders every Markdown file there, so each article, each opening page, the README and the OpenSpec specs exist a second time on github.io, each one declaring its own github.io canonical. github.io carries far more authority than caissio.app, so Google may keep those copies and treat the real pages as the duplicates.
- `/favicon.ico` answers 404: 83 requests in six days, from browsers and crawlers that ask for it by default whatever the page declares.
- `og:locale` is a bare language (`fr`, `en`, `es`, `de`) on four of the five languages, while Open Graph expects `language_TERRITORY` (`fr_FR`); only Portuguese is right (`pt_BR`).

## What Changes

- A searcher no longer finds the site's articles or opening pages on github.io: the GitHub Pages address serves only the old privacy URL that released app versions still open, and every other path there answers 404.
- A tap on the privacy link in an old app version still lands on `https://caissio.app/privacy/`, as today.
- Browsers, bookmarks and search results get the Caïssio icon at `/favicon.ico` too, drawn from the same `favicon.svg`.
- A page shared on a social network declares its language as `fr_FR`, `en_US`, `es_ES`, `pt_BR` or `de_DE`, with the other four as alternates in the same form.
- The build's SEO check fails on a malformed `og:locale`, so the fault cannot come back.

Out of scope: backlinks, new content, internal linking and the Bing Webmaster Tools setup (other changes or the maintainer's own steps); asking Google to drop the github.io copies faster than its own recrawl (the maintainer may do it in Search Console); `hreflang` values, which stay language-only (`fr`, not `fr-FR`) so that every French speaker is targeted; any change to the app.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `seo`: the site's pages exist at one public address only (no copy on GitHub Pages); a `/favicon.ico` is served; social previews declare `og:locale` in `language_TERRITORY` form.

## Impact

- GitHub: the Pages source moves from "deploy from the `main` branch" (Jekyll) to a GitHub Actions workflow that uploads the old privacy page only; a repository setting changes (Pages build type).
- Repository: `privacy.html` moves from the repository root into the folder the new workflow publishes; a new `.github/workflows/pages.yml`.
- Site: `public/favicon.ico` (generated from `public/favicon.svg`), an `icon` link in `nuxt.config.ts`, `og:locale` set per language in the default layout.
- Checks: `scripts/check-seo.mjs` and its tests gain the `og:locale` form and the favicon file.
