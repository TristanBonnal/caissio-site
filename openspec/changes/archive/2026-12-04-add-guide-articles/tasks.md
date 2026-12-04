# Tasks

## 1. Diagrams

- [x] 1.1 Check the license of the app's piece set for use on the website and copy it into `scripts/assets/pieces/` (or choose a public-domain set and add its credit to the legal notice); verify the credit in the legal notice matches the set used (2026-12-04: Rhosgfx tried first, then replaced by Caïssio's own set at the maintainer's request, see D2)
- [x] 1.2 Write `scripts/render-diagram.mjs` (D2) and the npm script `diagram`; verify it renders the Ruy Lopez position (after 1.e4 e5 2.Nf3 Nc6 3.Bb5) with Black to move, a flipped board and an arrow, and the SVG stays sharp at 3× zoom

## 2. Outlines

- [x] 2.1 Write the three outlines (D1), with positions validated by a chess library and sources for every number; verify each outline names the method, the positions, where the app fits and its sources

## 3. Articles

- [x] 3.1 Write the French opening, analysis and improve guides with their diagrams; verify `check:content` passes, each is 1,000–2,000 words and renders with diagrams, links and end card
- [x] 3.2 Write the English guides natively from the outlines; verify the same checks
- [x] 3.3 Write the Spanish guides and the Spanish FSRS article; verify the same checks and that `/es/blog/` lists four articles
- [x] 3.4 Write the Portuguese guides and the Portuguese FSRS article; verify the same checks and that `/pt-br/blog/` lists four articles
- [x] 3.5 Verify every guide links to the two others and to the FSRS article in its language, and the language switcher on each guide lands on the same guide in the other three languages
- [x] 3.6 Open Markdown links to other sites in a new tab (`ProseA` override, `isExternalLink` with tests); verify a guide's source link opens a new tab and a link to another guide does not (2026-12-04, maintainer request)

## 4. Checks

- [x] 4.1 Lint, typecheck and `nuxt generate` green; every new article checked in a browser at 375 px and 1440 px; Google Rich Results Test valid for one guide's Article data (2026-12-04: lint, typecheck, 47 tests, `check:content`, `nuxt generate` and `check:budget` green; the 12 guides, the Spanish and Portuguese FSRS articles and the Spanish and Portuguese listings checked in Chromium at 375 px and 1440 px: no console error, no failed request, no horizontal overflow, every diagram loaded, end card present; BlogPosting JSON-LD complete locally; the Google Rich Results Test needs a signed-in Google account; instead, once live, the BlogPosting data of the English, French and Portuguese guides was checked in production: headline, dates, image, author and language present)
