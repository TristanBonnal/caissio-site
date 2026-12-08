# Tasks

## 1. Open Graph locale

- [x] 1.1 Give each locale in `nuxt.config.ts` its Open Graph locale (`fr_FR`, `en_US`, `es_ES`, `pt_BR`, `de_DE`) and add the plugin that rewrites `og:locale` and `og:locale:alternate` in head tag resolution (design D2); verify in the generated `/`, `/en/whats-new/` and `/de/` that the tags match the seo spec scenarios and that `hreflang` and `<html lang>` are unchanged
- [x] 1.2 Make `scripts/check-seo.mjs` fail on an `og:locale` or `og:locale:alternate` outside `language_TERRITORY` form, naming the page, with cases in `scripts/check-seo.test.mjs`; verify `npm test` passes and the check fails on a fixture with `og:locale` `fr`

## 2. Site icon

- [x] 2.1 Write `scripts/build-favicon.mjs` (resvg render of `public/favicon.svg` at 16, 32 and 48 px, pure ICO writer) with `npm run build:favicon`, and a `node --test` case that reads the ICO header back (three images, largest 48 × 48, PNG payloads); verify `npm test` passes
- [x] 2.2 Generate and commit `public/favicon.ico`, declare it in `nuxt.config.ts` (`sizes="48x48"`) before the SVG icon; verify every generated page's head holds both icon links
- [x] 2.3 Make `scripts/check-seo.mjs` fail when `favicon.ico` is missing from the output or lacks an ICO header, with a test case; verify `npm run check:seo` passes on the build
- [x] 2.4 Document the favicon source and `npm run build:favicon` in `README.md` (content table); verify the documented command regenerates an identical file

## 3. GitHub Pages limited to the old privacy URL

- [x] 3.1 Move `privacy.html` from the repository root to `github-pages/privacy.html` unchanged (`git mv`), and update the project context in `openspec/config.yaml` and any README mention of the root file; verify `grep -rn "privacy.html"` finds no stale reference to the root file
- [x] 3.2 Add `.github/workflows/pages.yml` (push to `main` on `github-pages/**` or the workflow file, plus `workflow_dispatch`; permissions `pages: write`, `id-token: write`; configure, upload `github-pages/`, deploy), using the current major versions of the Pages actions; verify the workflow parses (`gh workflow view` after push, or `actionlint` if available)

## 4. Integration

- [x] 4.1 Lint, typecheck, `npm test` and `npm run build:release` green; `/`, `/en/whats-new/` and an opening page checked in a browser at 375 px and 1440 px (favicon shown in the tab, no console or CSP error)
- [x] 4.2 With the maintainer's go-ahead, switch the repository's Pages source to GitHub Actions right before merging (design, Migration Plan), merge, then verify: `tristanbonnal.github.io/caissio-site/privacy.html` answers 200 and forwards to `https://caissio.app/privacy/`; `tristanbonnal.github.io/caissio-site/` and `…/content/blog/fr/fsrs-vs-sm-2.html` answer 404; `https://caissio.app/favicon.ico` answers 200 (checked from the server, since the office network blocks caissio.app)

## Workflow follow-up

- Archive the change once 4.2 is verified on the live addresses.
- Optional, maintainer: verify `tristanbonnal.github.io` in Search Console and request removal of the old copies to speed up their exit from the index.
