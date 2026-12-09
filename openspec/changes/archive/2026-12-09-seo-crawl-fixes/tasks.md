# Tasks

## 1. One feedback URL

- [x] 1.1 In `scripts/feedback.test.mjs`, add cases for `feedbackSourcePage` reading the router's previous path (`'/es/blog/?x=1#top'` → `/es/blog/`, `'//evil.example/'` and `null` → `''`); see them fail, then extend `feedbackSourcePage` (design D1); verify `node --test scripts/feedback.test.mjs` passes
- [x] 1.2 Make the footer link to plain `/feedback/` and the feedback page read `history.state.back` once mounted (design D1); verify the generated pages hold no `?from=` (`grep -r "?from=" .output/public --include=index.html` finds nothing) and, in the browser, that a message sent from `/es/blog/` carries `/es/blog/` as its page (request payload in the network panel) (checked on the static build: the form's hidden `page` field holds `/es/blog/`; no API to post to locally)
- [x] 1.3 Add to `scripts/check-seo.mjs` a fault for any link in a page's HTML to a site URL with a query string, with a test case; verify `npm test` passes and the check passes on the build

## 2. Image media types

- [x] 2.1 Add the two `LocationMatch` blocks with `ForceType image/avif` and `ForceType image/webp` for `^/_ipx/f_avif` and `^/_ipx/f_webp` to the HTTPS vhost in `deploy/apache/caissio.app.conf` (design D2), and three checks to `deploy/tests/server-test.sh` (AVIF, WebP, `logo-512.png` as PNG); verify `apache2ctl configtest` passes in the test container, or on the server before reload

## 3. Hub diagram alt text

- [x] 3.1 Move `definingMoves` to `app/utils/defining-moves.ts` and re-export it from `scripts/starters.mjs`; add a test that replaying each repertoire's defining moves with chess.js gives its `diagram.fen` in `app/data/starters.json`; verify `npm test` passes, including the existing starters tests
- [x] 3.2 Add `diagramLine` to `hubEntries` (defining moves through `formatLine` in the page language), with a test (`caro_kann` in French → `1.e4 c6`, `italian` in French → `1.e4 e5 2.Cf3 Cc6 3.Fc4`); see it fail first; verify `npm test` passes
- [x] 3.3 Add `openings.hubDiagramAlt` to the five locale files, written natively per language, and use it for the hub entries' `alt` (design D3); verify in the generated `/ouvertures/` and `/de/eroeffnungen/` that the 12 diagrams have non-empty alt texts naming the opening and its line, and `npm run check:content` passes

## 4. Descriptions

- [x] 4.1 Rewrite the meta descriptions of `/en/whats-new/` (`meta.whatsNewDescription` in `i18n/locales/en.json`), `content/blog/en/how-to-improve-at-chess.md` and `content/blog/pt-br/como-melhorar-no-xadrez.md` to 120–160 characters, following `docs/voice.md`; verify their length in the generated pages
- [x] 4.2 Make `parseHead` return the meta description and `pageFaults` report a missing description or one outside 120–160 characters (design D4), with test cases at 119, 120, 160 and 161 characters; see them fail first; verify `npm test` passes and `npm run check:seo` passes on the build

## 5. Integration

- [x] 5.1 Lint, typecheck, `npm test` and `npm run build:release` green (the 2 study parser failures on Windows line endings that `main` already has excepted, and named in the PR); `/`, `/es/blog/`, `/es/feedback/` (opened from the footer) and `/ouvertures/` checked in a browser at 375 px and 1440 px, with no console or CSP error (locally the OG image prerender times out, so the build ran with OG images skipped; CI builds them)
- [x] 5.2 After merge and publication, the maintainer runs `deploy/setup.sh caissio-deploy.pub` as root on the server; then verify `curl -sI "https://caissio.app/_ipx/f_avif&q_80&s_280x607/screens/fr/home.png"` answers `Content-Type: image/avif`, and the WebP URL `image/webp` (done 2026-12-09: AVIF, WebP and PNG answer their own types)

## Workflow follow-up

- One week after publication: in the Search Console, the "Excluded by noindex" count stops growing and Googlebot's `/feedback/` fetches in the server logs fall to a handful.
- Archive the change once 5.2 is verified.
