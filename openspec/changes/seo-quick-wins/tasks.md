# Tasks

## 1. Checks first (D5)

- [x] 1.1 Write failing `node --test` cases in `scripts/check-seo.test.mjs` for `siteNameFaults` (graph with `WebSite` and `alternateName` "Caissio" passes; missing node or missing name fails and names the page) and `hubGuideFaults` (hub with 12 linked openings and 3 questions passes; 11 links, no section, 2 or 6 questions fail and name the hub, the language and a missing path); verify `npm test` fails on them
- [x] 1.2 Implement both functions in `scripts/check-seo.mjs` and call them from `main()`; verify `npm test` passes
- [x] 1.3 Write failing `node --test` cases in `scripts/hub-content.test.mjs` for the hub guide source check (300 to 500 words, each of the 12 opening paths linked, 3 to 5 questions) and the learning guide's questions (3 to 5); implement them in `scripts/hub-content.mjs`, run them from `npm run check:content`; verify `npm test` passes and `npm run check:content` fails while the guides and questions are missing

## 2. Site name (D1)

- [x] 2.1 Add `defineWebSite({ alternateName: 'Caissio' })` site-wide in the default layout; verify with `npm run generate` that `/`, `/ouvertures/` and `/de/blog/schacheroeffnung-lernen/` each have one `WebSite` per `@id` with `alternateName` "Caissio" (fall back to `app/app.vue` if not)

## 3. Questions on articles (D3)

- [x] 3.1 Add the optional `faq` (3 to 5 `{ q, a }`) to `blogSchema` and `pageSchema` in `content.config.ts`; write the `CommonQuestions` component and the `blog.questions` key in the five locale files; verify `npm run lint` and `npm run typecheck` pass
- [x] 3.2 Render the questions in `app/pages/blog/[slug].vue` after the body and before the Play Store card, with the `FAQPage` type and `Question` items only when the article has `faq`; verify on `npm run generate` output that `/en/blog/fsrs-vs-sm-2/` is unchanged (no section, no `FAQPage`)

## 4. Learning guide (D2, D3)

- [x] 4.1 Write the 4 questions of the learning guide natively in the five languages (memorising, how many openings, how long with the opening-depth study named, how often to review), and the new titles of D2, per `docs/voice.md`; verify `npm run check:content` passes (titles, voice, questions) and the guide's JSON-LD has 4 `Question` items in each language

## 5. Improvement guide (D6)

- [x] 5.1 Write the English title and the five descriptions of the improvement guide per D6 and `docs/voice.md`; verify `npm run check:content` passes and each description has 120 to 155 characters

## 6. Hub guide (D4)

- [x] 6.1 Write `content/pages/<language>/openings-guide.md` in five languages, natively: types of openings with the 12 openings linked, openings for a beginner, 3 to 4 questions; verify the test of 1.3 and `npm run check:content` pass
- [x] 6.2 Render the guide in `<section data-hub-guide>` and the questions in `<section data-hub-questions>` after the groups in `app/pages/openings/index.vue`, type the page `CollectionPage` and `FAQPage`, add the `Question` items; verify with `npm run build:release` that `check:seo` passes, including the checks of group 1, and that the `ItemList` still has 12 entries

## 7. Integration

- [x] 7.1 lint, typecheck and nuxt generate green (`npm run build:release`), `npm test` green; raise the OG image render timeout if the local prerender times out (D7)
- [x] 7.2 Every changed page checked in a browser at 375 px and 1440 px: the five hubs, the learning guide in French, English and German, the English improvement guide, one article without questions

## Workflow follow-up

- Open the PR against `main` with auto-merge, CI green.
- After deploy, run `https://caissio.app/` and `https://caissio.app/es/aperturas/` through the Schema.org validator: no error (the validator cannot reach the local preview).
- Two weeks after deploy, compare in the Search Console the learning guides, the improvement guide and `/es/aperturas/` (impressions, position, clicks) with 5 to 7 December.
- Archive `seo-quick-wins` after merge.
