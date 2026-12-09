# Tasks

## 1. Checks first (D5)

- [x] 1.1 Write failing `node --test` cases in `scripts/check-seo.test.mjs` for `clusterLinkFaults` (link in a `<p>` counts; link only in a `<nav>` or wrapping a card does not; fault names page and guide) and `hubStartFaults` (missing section, section with one link); verify `npm test` fails on them
- [x] 1.2 Implement both functions and the guide-path constant in `scripts/check-seo.mjs`, call them from `main()`; verify `npm test` passes
- [x] 1.3 Write `scripts/hub-content.mjs` and its `node --test` tests (80 to 150 words, the links named by the specs), and run it from `npm run check:content` on `content/pages/<language>/{tools,blog}-start.md`; verify check:content fails while the files are missing

## 2. Analysis guide snippet (D1)

- [x] 2.1 Rewrite the title (fr, en, de) and the description (five languages) of the analysis guide's front matter, per D1 and `docs/voice.md`; verify `npm run check:content` passes and each description has 120 to 155 characters

## 3. Cluster links (D2, D3)

- [x] 3.1 Add the guide sentence to the chapters introduction of the 60 opening pages, one natively written sentence per language; verify `npm run check:content` passes
- [x] 3.2 Add `features.items.learning.guide` with a `{guide}` slot in the five locale files and render it in the learning feature, split around its slot, with a link to the guide of the page's language; verify `npm run lint` and `npm run typecheck` pass

## 4. Hub paragraphs (D4)

- [x] 4.1 Write `tools-start.md` and `blog-start.md` in five languages, natively, per the specs; verify the test of 1.3 passes and `npm run check:content` passes
- [x] 4.2 Render them after the cards in `app/pages/tools/index.vue` and `app/pages/blog/index.vue` inside `<section data-hub-start>`; verify with `npm run build:release` that `check:seo` passes, including the checks of group 1

## 5. Directory URLs (D6)

- [x] 5.1 Add checks to `deploy/tests/server-test.sh`: `/index.html` → 301 `/`, `/en/blog/index.html?x=1` → 301 `/en/blog/?x=1`, `/` and `/en/` still 200, `/404.html` not redirected, setup refuses a server without mod_rewrite; run `deploy/tests/run.sh` and verify the new checks fail
- [x] 5.2 Add the rewrite rule to `deploy/apache/caissio.app.conf` and the mod_rewrite check to `deploy/setup.sh`; run `deploy/tests/run.sh` and verify every check passes
- [x] 5.3 Note in `deploy/README.md` that this change needs `setup.sh` re-run on the Pi; verify the README states the `curl` check

## 6. Integration

- [x] 6.1 lint, typecheck and nuxt generate green (`npm run build:release`), `npm test` green
- [x] 6.2 Every changed page checked in a browser at 375 px and 1440 px: `/`, `/en/`, `/outils/`, `/de/tools/`, `/blog/`, `/pt-br/blog/`, one opening page per language, the analysis guide in French and English

## Workflow follow-up

- Open the PR against `main` after PR #46, CI green.
- After merge: `sudo deploy/setup.sh caissio-deploy.pub` on the Pi, then `curl -sI https://caissio.app/index.html` shows 301 to `/`.
- Archive `seo-content-boost` once the Pi runs the new configuration.
