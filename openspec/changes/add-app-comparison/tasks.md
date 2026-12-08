# Tasks

## 1. Facts

- [ ] 1.1 Gather Caïssio's facts for every table row from the app repo (README, `openspec/specs/pro-subscription/spec.md`, store listing) into `docs/app-comparison-sources.md`; verify each row cites the app-repo file it comes from
- [ ] 1.2 Re-check every row for Chessable, Chessbook, Listudy and Chess Prep Pro on the publisher's own site, help pages and store listings, starting from the `docs/LAUNCH.md` table, and record value, source URL and check date per cell in `docs/app-comparison-sources.md`, "not stated" where the publisher says nothing; verify no cell relies on a third-party source

## 2. Articles

- [ ] 2.1 Write the French article `content/blog/fr/applis-pour-apprendre-ses-ouvertures.md` (`translationKey: "app-comparison"`, `updated` = check date, 3 to 5 key points answering by kind of player, the table with its "Faits vérifiés le …" caption and source links, one section per app with when it is the better choice, Caïssio's limits, trademark and "not affiliated" sentence), following `docs/voice.md`; verify 1,200 to 2,000 words and `npm run check:content` passes
- [ ] 2.2 Write the English, Spanish, Portuguese and German articles natively from the same sources, at the slugs of the spec; verify each table holds the same facts as `docs/app-comparison-sources.md`, the language switcher moves between the five, and `npm run check:content` passes
- [ ] 2.3 Link the comparison from the reviewing section of the opening guide and from the FSRS vs SM-2 article in each language, and the comparison to both and to the openings hub; verify the ten new links and the comparison's three links resolve in the generated site

## 3. Content check

- [ ] 3.1 Add to `scripts/check-content.mjs` a warning, not an error, for an `app-comparison` article whose `updated` is more than 180 days before today, with a test case; verify `npm test` passes and a fixture dated 200 days back prints the warning and exits 0

## 4. Integration

- [ ] 4.1 Verify each article without JavaScript (table and every row shown), at 375 px (table scrolls in its box, page does not scroll horizontally) and that every external link opens in a new tab
- [ ] 4.2 Verify `npm run build:release` passes (SEO check: title, description, one `h1`, hreflang to the four other versions) and the IndexNow digests mark the five new and ten changed articles
- [ ] 4.3 Lint, typecheck and `nuxt generate` green; the five articles and the two linking articles checked in a browser at 375 px and 1440 px, no console or CSP error

## Workflow follow-up

- Archive the change before the feature commit, so specs and code land together.
- After publication, the maintainer re-checks the facts at least every 180 days (the content check warns) and shares the article where players ask the question (forums, Reddit), which is the off-site part of the GEO work.
