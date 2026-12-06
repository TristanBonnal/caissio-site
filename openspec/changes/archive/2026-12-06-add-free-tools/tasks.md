# Tasks

Apply after `add-opening-pages`: the quiz and the finder link to its opening pages and read its `app/data/starters.json`.

## 1. Decisions with the maintainer

- [x] 1.1 Review with the maintainer the quiz rule table (D2), the slugs (D1) and the FIDE regulations' edition to implement (D5); record the outcome in design.md; verify every quiz recommendation is one of the 12 ready-made repertoires

## 2. Shared ground

- [x] 2.1 Write the tests first: the Play Store link builder joins several repertoire keys into `utm_content`; the measurement module drops the query of tool pages' URLs. See them fail, then implement (D6, D7); verify the tests pass
- [x] 2.2 Create the tools page and the four tool pages with translated paths, a client-only slot for each tool hydrated when visible, and the text collection `content/tools/<locale>/`; verify the four URLs per language prerender, the switcher moves between translations, and with JavaScript off each tool's place says it needs JavaScript
- [x] 2.3 Extend `check:budget` to the tool pages (180 KB gzipped without interaction); verify it passes on the built output

## 3. Which opening to play

- [x] 3.1 Write the quiz rule tests first: the spec's scenarios, the "1.e4: Alapin and Advance" addition, every answer combination reaching three recommendations among the 12; see them fail, implement the rule table from task 1.1; verify the tests pass
- [x] 3.2 Build the quiz component (7 questions, result with reasons, links to opening pages, badge with campaign `tool-quiz` and the keys as content, state in the URL); verify a shared result URL reproduces the result and the canonical has no query
- [x] 3.3 Write the quiz page text and the reasons per recommendation natively in the four languages; verify `check:content` passes (length 300 to 600 words, avoid list)

## 4. Opening name finder

- [x] 4.1 Write the data script's tests first (a position keyed by the app's format, a translated name, a position on a ready-made line mapped to its repertoire); see them fail, write the script producing `public/tools/openings.json` (D3) and add it to the import documented in `README.md`; verify the file is at most 150 KB gzipped
- [x] 4.2 Write the input tests first: FEN, PGN with tags and comments, moves in each language's letters and in English, Spanish "R" as king, the illegal-move message; see them fail, implement; verify the tests pass
- [x] 4.3 Build the finder component (dynamic import of `chess.js` and the data on first input, board with Caïssio's pieces, name, code, translated name, link to the opening page); verify the spec's three scenarios in a browser and that nothing is requested before the first input
- [x] 4.4 Write the finder page text natively in the four languages; verify `check:content` passes

## 5. Training plan

- [x] 5.1 Write the plan tests first: the guide's week at 4 hours on 7 days, 2 hours on 7 days, 3 hours on 5 days, 8 hours on 7 days (D4); see them fail, implement; verify the tests pass
- [x] 5.2 Build the plan component and its print stylesheet, state in the URL; verify the printout shows only the week's table and a shared URL reproduces the plan
- [x] 5.3 Write the plan page text natively in the four languages, quoting the guide's rules and linking to the guide; verify `check:content` passes

## 6. Elo calculator

- [x] 6.1 Write the Elo tests first from the FIDE regulations' worked examples and the spec's scenarios (expected score table, 400-point rule, K factors, performance table); see them fail, implement; verify the tests pass
- [x] 6.2 Build the calculator component (rating, K with its rules, a list of games, per-game and total results); verify the spec's scenarios in a browser
- [x] 6.3 Write the calculator page text natively in the four languages, naming the regulations' edition and date; add the yearly check to `README.md`; verify `check:content` passes

## 7. Links and data

- [x] 7.1 Structured data: `WebApplication`, `BreadcrumbList` and `Question` items on each tool page, `CollectionPage` with `ItemList` on the tools page (D8); verify with the Schema.org validator on the tools page and one tool page, with no error
  - Checked on the built output on 2026-12-06: the JSON-LD parses, carries these types, and references the same nodes as the existing pages. The online validator runs on the public URLs after publication (see the follow-up below).
- [x] 7.2 Footer link to the tools page; links from the guide on improving to the training plan and from the guide on analysing games to the finder, in the four languages; verify the landing-page and blog scenarios and that `check:content` passes

## 8. Integration checks

- [x] 8.1 Lint, typecheck, `npm test`, `check:content`, `nuxt generate`, `check:budget` and `check:seo` green; the tools page and the four tools in the four languages checked in a browser at 375 px and 1440 px: each tool used once, no console error, no request to another origin, no horizontal overflow

## Workflow follow-up

- Archive the change before the feature commit, so specs and code land together.
- After publication, run the Schema.org validator on the public tools page and one tool page (task 7.1).
- After publication, inspect the tools page and one tool per language in Search Console.
