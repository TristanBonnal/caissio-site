# Tasks

## 1. Orphan check (test first)

- [x] 1.1 In `scripts/check-seo.test.mjs`, add failing tests for a pure function that takes the generated pages (path and HTML) and the tool paths per language, counts links found inside `<main>` of pages that are neither a tool page nor the tools page, and returns one fault per tool and language with none, ignoring header and footer links (design D6); verify `npm test` fails on the new tests only
- [x] 1.2 Implement the function in `scripts/check-seo.mjs` and call it from its main run on the generated site; verify `npm test` passes, and that `npm run check:seo` on a fresh `nuxt generate` reports the quiz and the Elo calculator as orphans in all five languages (the state before the content tasks)

## 2. Tool page related list

- [x] 2.1 Add the tool-to-guide map to `app/utils/tools.ts` (design D2) with a test in `scripts/tools.test.mjs` that every tool key has a guide `translationKey` existing in every language's blog collection; verify `npm test` passes
- [x] 2.2 Add the related `nav` after the call to action of the tool page: other tools in `toolKeys` order under their names, then the guide, with the heading and labels in the five locale files; verify `npm run check:content` passes, and with JavaScript disabled `/en/tools/which-chess-opening-to-play/` lists the three other English tools and `/en/blog/how-to-learn-a-chess-opening/`, and `/outils/calcul-elo/` lists `/blog/progresser-aux-echecs/`

## 3. Opening pages and hub

- [x] 3.1 Add the quiz line to the opening page's related list, with its label in the five locale files; verify the English Caro-Kann page links to `/en/tools/which-chess-opening-to-play/` and the German one to `/de/tools/welche-eroeffnung-spielen/`
- [x] 3.2 Add one sentence linking to the quiz to the hub introduction in the five languages, where it discusses choosing by the positions one likes, keeping each introduction within 150 to 300 words; verify `npm run check:content` passes and `/pt-br/aberturas/` links to `/pt-br/ferramentas/qual-abertura-jogar/`

## 4. Guides

- [x] 4.1 In section 1 of the guide on learning an opening, add a natively written sentence linking to the quiz, in the five languages; verify each article links to its language's quiz page
- [x] 4.2 In "Measure over months" of the guide on improving at chess, add a natively written sentence linking to the Elo calculator, in the five languages; verify each article links to its language's calculator and `npm run check:content` passes (voice check included)

## 5. Footer

- [x] 5.1 Add the tools column to the footer (design D5): heading linking to the tools page, each tool by name from the tools collection in `toolKeys` order, stacked below 768 px; verify on `/de/` that the footer lists the four German tool paths, and at 375 px that the column sits below the main links with no horizontal scroll

## 6. Integration

- [x] 6.1 Run `nuxt generate` then `npm run check:seo`; verify no tool is reported orphan in any language and every other SEO check still passes
- [x] 6.2 Verify `npm run build:release` keeps the home page under its 185 KB and tool pages under their 180 KB JavaScript budgets in every language
- [x] 6.3 Lint, typecheck and `nuxt generate` green; a tool page, an opening page, the openings hub, both guides and the home page footer checked in a browser at 375 px and 1440 px in French and German, in light and dark, no console or CSP error

## Workflow follow-up

- Archive the change before the feature commit, so specs and code land together.
