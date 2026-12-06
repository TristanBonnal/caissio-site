# Tasks

Apply after `seo-foundations` is archived: this change uses its translated paths, key points box, author identity and `x-default` rule.

## 1. Import from the app

- [x] 1.1 Write the import tests first, with fixture PGN and ARB files: a note with arrows and highlights is recorded per language; a note key missing in Spanish fails and names the key and the language; an illegal move fails and names the file; side lines keep their branch point. See them fail, then write `scripts/import-starters.mjs` and the npm script `import:starters` (D1); verify the tests pass and the real import writes `app/data/starters.json` with 12 repertoires and 57 chapters
- [x] 1.2 Write the notation tests first (piece letters per language, move numbers, "3...Ff5" after a break), see them fail, implement the pure function (D4); verify the tests pass
- [x] 1.3 Add the import to `README.md` (commands and content table: what to run after the app's ready-made repertoires change); verify the documented command runs as written

## 2. Diagrams

- [x] 2.1 Write tests first for arrow colors and square highlights read from the app's codes (`[%cal Gc6d5,Rf3e5]`, `[%csl Gc8]`), see them fail, extend `scripts/render-diagram.mjs` (D5); verify the tests pass and the Caro-Kann advance diagram renders from Black's side with its green arrow
- [x] 2.2 Make the import render one SVG per chapter and per repertoire into `public/openings/diagrams/`; verify 69 files, `npm run check:sharpness` passes at 3×, and each is at most 130 KB
- [x] 2.3 Render the hub thumbnails as raster images from the repertoire SVGs (D5); verify the hub's images weigh at most 300 KB in total on the built page

## 3. Pages and links

- [x] 3.1 Add the four `openings_<locale>` collections (front matter: title, description, key, takeaways, faq, related) and the hub and opening pages with translated paths (D3); verify a draft Caro-Kann page renders at its four URLs and the language switcher moves between them
- [x] 3.2 Write the content check tests first: an opening page whose chapter blocks differ from the imported chapters fails naming the page and the chapter; written text under 800 or over 1,500 words fails; an unknown `related` key fails. See them fail, implement in `check:content`; verify the tests pass
- [x] 3.3 Build the chapter block (D2): `h2` chapter name, main line in the page's notation, diagram with localized alt and caption, the app's notes, side lines, then the written paragraph; verify on the draft page in French that the advance section starts "1.e4 c6 2.d4 d5 3.e5 Ff5" and shows the app's note
- [x] 3.4 Write the link tests first in `scripts/play-store-link.test.mjs` (a repertoire's key adds `utm_content`, other placements do not), see them fail, extend the Play Store link builder; then build the call-to-action card with the imported app labels, campaign `opening-<key>` and content `<app key>` (D6); verify the French Caro-Kann badge opens Google Play with `hl=fr`, campaign `opening-caro-kann` and content `caro_kann`
- [x] 3.5 Structured data: `CollectionPage` with `ItemList` on the hub; `Article`, `BreadcrumbList` and `Question` items on opening pages; verify the JSON-LD of `/ouvertures/` and the draft page, and run the Schema.org validator on both with no error
- [x] 3.6 Header menu and footer links to the hub, and links from the home page's ready-made repertoires section to each opening and to the hub; verify the header menu fits on one line at 1024 px in all four languages and the landing-page scenarios hold
- [x] 3.7 Link the four guides on learning an opening to the hub where they discuss choosing lines; verify the link in each language and `check:content` passes

## 4. Writing, in batches

- [x] 4.1 Write the 12 outlines (D8): idea, who it suits, each chapter's plans and usual mistake, 3 to 5 questions taken from each language's searches, sources for any number, the two related pages (D7), and the final slugs of `e4_others` and `open_games`; have the maintainer review them; verify each outline covers every imported chapter
- [x] 4.2 Write the hub introductions in the four languages (150 to 300 words, linking to the guide on learning an opening); verify `check:content` passes and the hub lists the published pages in two groups
- [x] 4.3 Batch 1: Caro-Kann, London System, Italian Game. French first, reviewed by the maintainer, then English, Spanish and Portuguese natively; verify `check:content` passes, every move sequence in the prose is legal by `chess.js`, and the 12 pages render with their diagrams, questions, card and related links
- [x] 4.4 Batch 2: Sicilian Najdorf, French Defense, Queen's Gambit, with the same steps and checks as 4.3
- [x] 4.5 Batch 3: Ruy Lopez, Open Games (1…e5), Queen's Gambit Declined, with the same steps and checks as 4.3
- [x] 4.6 Batch 4: Slav Defense, English Opening, 1.e4: Alapin and Advance, with the same steps and checks as 4.3; verify the hub now shows six White and six Black openings in every language

## 5. Integration checks

- [x] 5.1 Lint, typecheck, `npm test`, `check:content`, `nuxt generate`, `check:budget` and `check:seo` green; the hub and every opening page in the four languages checked in a browser at 375 px and 1440 px, and the header at 1024 px: no console error, no failed request, no horizontal overflow, diagrams loaded

## Workflow follow-up

- Batches may be published as they pass review; archive the change before the commit that completes batch 4, so specs and code land together.
- After publication, inspect the hub and one opening per language in Search Console, and confirm in Matomo that badge clicks are recorded under `opening-<key>`.
