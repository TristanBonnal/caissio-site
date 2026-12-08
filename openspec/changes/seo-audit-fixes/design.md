# Design

## Context

- GitHub Pages is on for the repository in its legacy mode: Jekyll builds the root of `main` on every push (`build_type: legacy`, source `main` `/`). That is how the root `privacy.html` reaches `https://tristanbonnal.github.io/caissio-site/privacy.html`, the URL hard-coded in released app versions (legal-pages, "Old privacy URL kept"). It is also how every other `.md` of the repository gets published.
- `og:locale` and `og:locale:alternate` come from `@nuxtjs/i18n` in strict SEO mode. The module derives them from each locale's `language` (`fr`, `en`, `es`, `pt-BR`, `de`) by turning `-` into `_`. It offers no option to set them apart, and in strict mode its tags carry no key that a page could override. Alternates already follow the languages a page exists in.
- `language` also feeds `hreflang`, `<html lang>` and the sitemap alternates. The seo spec fixes those as language-only codes.
- Icons: `public/favicon.svg` (declared in `nuxt.config.ts`), `public/apple-touch-icon.png` and `public/logo-512.png` are committed files. `@resvg/resvg-js` is already a dependency (OG images, diagrams). Apache caches `.ico` for 7 days like other images, and the CSP allows images from the site's own origin.

## Goals / Non-Goals

**Goals:**
- The GitHub Pages address publishes one file that is reviewed in `main`, so nothing new can leak there when the repository grows.
- `og:locale` gets fixed without touching `hreflang`, `<html lang>` or the sitemap.
- One drawing for every icon: the ICO is generated from `favicon.svg`, not drawn again.

**Non-Goals:**
- Removing the github.io copies from Google's index by request: they drop once they answer 404 and Google recrawls them.
- A web app manifest or other icon sizes.

## Decisions

### D1. GitHub Pages deployed by a workflow that uploads one folder
`privacy.html` moves from the repository root to `github-pages/privacy.html`, unchanged. A new workflow, `.github/workflows/pages.yml`, uploads that folder as the Pages artifact and deploys it. The repository's Pages source switches from "Deploy from a branch" to "GitHub Actions" (`build_type: workflow`). From then on, the GitHub Pages address serves `privacy.html` and answers 404 everywhere else, including at its root. The workflow runs on pushes to `main` that touch `github-pages/**` or the workflow itself, and on demand.
- Rejected: a Jekyll `_config.yml` that excludes the content folders. Any new folder would be published by default, and Jekyll would keep rendering whatever is not excluded.
- Rejected: an orphan `gh-pages` branch holding only `privacy.html`. The file would live outside `main`, out of review, and a branch clean-up could delete the URL that old app versions open.
- Rejected: turning GitHub Pages off. The privacy link of released app versions would break, and the Play policy needs a working privacy policy URL.

### D2. `og:locale` rewritten from a per-locale value, in a head hook
Each locale in `nuxt.config.ts` gains an Open Graph locale (`fr_FR`, `en_US`, `es_ES`, `pt_BR`, `de_DE`). A small Nuxt plugin hooks into head tag resolution. It replaces the content of the `og:locale` and `og:locale:alternate` tags that the i18n module emits with the matching Open Graph locale. The module keeps deciding which alternates a page has, so a page in four languages keeps four.
- Rejected: changing each locale's `language` to `fr-FR`, `en-US`, and so on. That would narrow `hreflang` to one country per language, against the seo spec, and move `<html lang>` and the sitemap with it.
- Rejected: adding `og:locale` with `useSeoMeta` in the layout. In strict mode the module's tags have no key to replace, so pages would carry two `og:locale` tags.
- Rejected: rewriting the built HTML after generation. The development server would then show other tags than production, and the build would carry a hidden step.

### D3. ICO generated from the SVG by a script, committed
`scripts/build-favicon.mjs` renders `public/favicon.svg` with resvg at 16, 32 and 48 px. It writes `public/favicon.ico` as an ICO container holding the three PNG images, a form that browsers and Google read. The ICO writer is a pure function tested with `node --test`. The generated file is committed like `apple-touch-icon.png`, and the script runs again only when the SVG changes (`npm run build:favicon`). `nuxt.config.ts` declares `/favicon.ico` (`sizes="48x48"`) before `/favicon.svg`. Browsers that read SVG keep the SVG.
- Rejected: an Apache redirect from `/favicon.ico` to `/favicon.svg`. The hosting spec forbids relying on host-specific rules, and clients that ask for `.ico` do not all read SVG.
- Rejected: a PNG renamed `.ico`. Some clients reject it.
- Rejected: a favicon package or an online generator. That would add a dependency or a manual step, when resvg is already installed.
- Rejected: generating the ICO on every build. That would add build time for a file that changes once in years.

### D4. The SEO check guards both fixes
`scripts/check-seo.mjs` fails on a page whose `og:locale` or `og:locale:alternate` does not match `language_TERRITORY`. It also fails if `favicon.ico` is missing from the output or does not start with an ICO header. Its tests gain those cases. The GitHub Pages behaviour is checked once, by hand, after publication (task 4): no build can see it.

## Risks / Trade-offs

- [`privacy.html` disappears between the switch and the first workflow deployment] → switch the Pages source just before merging. GitHub keeps serving the last legacy deployment until the workflow's first deployment replaces it, and the merge itself triggers that deployment (see Migration Plan).
- [The head hook depends on how `@nuxtjs/i18n` names its tags] → the SEO check fails the release if an `og:locale` comes out in the wrong form after an upgrade.
- [Google keeps the github.io copies for a while] → they answer 404 from the first deployment and leave the index at the next recrawl. The maintainer may speed this up with Search Console's removal tool on a verified `tristanbonnal.github.io` property.

## Migration Plan

1. Merge nothing yet. Implement and push the branch, then check the site build and the SEO check in CI.
2. Right before merging, switch the Pages source to GitHub Actions (`gh api -X PUT repos/TristanBonnal/caissio-site/pages -f build_type=workflow`, with the maintainer's go-ahead). The last legacy deployment keeps serving meanwhile.
3. Merge. The push to `main` runs `pages.yml`, which deploys `github-pages/` only, and `deploy.yml`, which publishes the site.
4. Check the three GitHub Pages scenarios and `https://caissio.app/favicon.ico`.

Rollback: switch the Pages source back to "Deploy from a branch" (`main`, `/`) and restore `privacy.html` at the root. The previous behaviour returns at the next legacy build.
