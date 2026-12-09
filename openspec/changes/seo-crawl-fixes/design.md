# Design

## Context

- The footer builds its feedback link as `{ path: localePath('/feedback'), query: { from: route.path } }`. The feedback page reads `route.query.from` once mounted, checks it with `feedbackSourcePage` (a site path of at most 200 characters) and sends it with the message. The page is `noindex, follow` with a canonical to `/feedback/`, so nothing was indexed wrongly: the cost is crawl. Between 3 and 8 December, Googlebot fetched `/feedback/` URLs 203 times against about 700 fetches of real pages.
- `@nuxt/image` (IPX, static) names a resized image after its source: `/_ipx/f_avif&q_80&s_280x607/screens/fr/home.png` holds AVIF bytes. Apache picks the media type from the last extension, `.png`, and every response carries `X-Content-Type-Options: nosniff`. The vhost already has a `LocationMatch` on `^/(_ipx|…)/` for caching. The vhost is installed by `deploy/setup.sh`, run by hand as root on the server; the deploy workflow publishes releases, not Apache configuration.
- Hub entries come from `hubEntries` (`app/utils/openings.ts`) through the build-only `/api/openings/<locale>` route. Each entry's diagram is the position after the opening's defining moves, which live in `definingMoves` in `scripts/starters.mjs`, used by the import. `diagram.ply` equals their count, but the first chapter's main line does not always start with them (Sicilian, Queen's Gambit Declined, Slav, Italian: some chapters leave earlier). Chapter diagrams on opening pages already get alt text from `openings.diagramAlt` in each locale file, with moves formatted by `formatLine` in the page language's piece letters.
- `scripts/check-seo.mjs` reads every sitemap page of the built output and already parses the head (title, alternates, `og:locale`). It does not read the meta description.

## Goals / Non-Goals

**Goals:**
- One feedback URL per language for crawlers, with the source page still in each message.
- Correct image media types with no change to image URLs, so that no indexed image URL moves.
- Hub diagram alt text built from the same data as the diagram itself, so they cannot disagree.
- Description length enforced at build time, like title length.

**Non-Goals:**
- A redirect from `/index.html` to `/` (see the proposal).
- Rewording descriptions beyond the three that fail.

## Decisions

### D1. The feedback page takes the source page from the router's history state
The footer links to plain `/feedback/`. Vue Router records, in `history.state.back`, the full path of the route the visitor navigated from; the feedback page reads it once mounted and gives it to `feedbackSourcePage`, which now drops any query string or fragment before checking that it is a path of the site. A reload keeps the state, so the source survives it.
- Trade-off accepted: a visitor who opens the form in a new tab, or lands on it from outside, sends no source page, as happens today when the query is missing.
- Rejected (tried first, during implementation): the source in the fragment, `/feedback/#from=/es/blog/`. Nuxt's scroll behaviour treats a fragment as an anchor, finds no element with that id and leaves the page where it was, so a visitor coming from the footer would land mid-form.
- Rejected: `document.referrer`. In-app navigation does not update it, and the footer link is a client-side navigation.
- Rejected: `rel="nofollow"` on the link. Google treats it as a hint and may still crawl the 155 URLs; they would also stay in the HTML.
- Rejected: a `Disallow: /*?from=` in `robots.txt`. Disallowed URLs can still be indexed from links, without their `noindex`, and the 155 links would remain.

### D2. Apache forces the media type of resized images by their format segment
Two `LocationMatch` blocks in the HTTPS vhost: `^/_ipx/f_avif[&_/]` → `ForceType image/avif`, and `^/_ipx/f_webp[&_/]` → `ForceType image/webp`. Other IPX outputs (`f_png`, `f_jpeg`) keep the type their extension gives. `deploy/tests/server-test.sh` gains three checks (AVIF, WebP, plain PNG).
- Rejected: renaming outputs to `.avif`/`.webp`. IPX derives the name from the source and the format modifier; changing it means patching the module, and every image URL Google has seen would change.
- Rejected: dropping `nosniff`. It is a security header the hosting spec requires, and it would only hide the wrong type.

### D3. Defining moves move to a shared module, and the hub alt text quotes them
`definingMoves` moves from `scripts/starters.mjs` to `app/utils/defining-moves.ts`, a plain data module that the import script re-exports, so the import's behaviour does not change. `hubEntries` adds `diagramLine`: the defining moves formatted with `formatLine` in the page language (`1.e4 c6`, `1.e4 e5 2.Cf3 Cc6 3.Fc4`). The hub's `img` gets `alt = t('openings.hubDiagramAlt', { opening, line })`, a new key in the five locale files, for example "{opening} : position après {line}" (fr) and "{opening}: position after {line}" (en). A test checks that, for every repertoire, replaying the defining moves gives `diagram.fen`, so text and image cannot diverge silently.
- Rejected: the first `ply` moves of the first chapter. For four repertoires the first chapter leaves the defining moves earlier, so the text would name another position.
- Rejected: storing the line in `starters.json`. It is regenerated from the app repository by `npm run import:starters`; adding a field means running that import, which also brings whatever the app changed since.
- Rejected: `alt=""` kept with the name as caption. The diagrams then stay invisible to image search, which is the point of the change.

### D4. The SEO check measures descriptions
`parseHead` also returns the meta description, and `pageFaults` reports a missing description or one outside 120–160 characters, counted in characters (code points), like titles. The three failing descriptions are rewritten in their language, following `docs/voice.md`, before the check is turned on, so that the release build stays green.
- Rejected: a warning instead of a failure. The spec bound was already there and three pages broke it unnoticed.

## Risks / Trade-offs

- [The Apache part needs a manual step] → Until the maintainer runs `deploy/setup.sh caissio-deploy.pub` as root on the server, images keep the wrong type. The tasks end with that step and a `curl -I` check, and nothing else in the change depends on it.
- [A visitor who opens the form with no fragment] → The message goes without a source page, as today when the query is missing.
- [Old `?from=` URLs already known to Google] → The page reads only the fragment, so the query form is not kept alive. Old URLs still answer 200 with `noindex` and a canonical to `/feedback/`, and Google stops crawling them once no page links to them.
