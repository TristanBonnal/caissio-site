# Tasks

## 1. English Elo calculator (D3)

- [x] 1.1 In `content/tools/en/elo.md`, set the title to "FIDE rating calculator: Elo change and performance", or the shorter form from D3 if the rendered title with its suffix goes past 60 characters, and use "FIDE rating calculator" once in the method's first paragraph; verify `npm run check:content` passes, and that the built `/en/tools/elo-calculator/` has a `<title>` of at most 60 characters ending with "Caïssio" and an `h1` starting with "FIDE rating calculator"

## 2. Comparison article titles (D1, D2)

- [x] 2.1 Retitle the comparison article in the five languages with the spec's phrase, written natively (e.g. en "Best apps to learn chess openings, compared", fr "Meilleures applis pour apprendre ses ouvertures", es "Mejores apps para aprender aperturas de ajedrez", pt-BR "Melhores apps para aprender aberturas de xadrez", de "Die besten Apps, um Schacheröffnungen zu lernen"), keep the slugs and leave `updated` as is (it is the facts' check date); verify `npm run check:content` passes (voice and descriptions) and each built title has at most 60 characters including the suffix
- [x] 2.2 Check that the opening of each article and its key points still answer "which app for which player" under the new title, and adjust the first sentence if it reads oddly; verify by reading the five built pages
- [x] 2.3 Update the anchor text of the in-article links that quote the old titles (learning guides and FSRS articles, ten links) to the new titles; verify no content file still quotes an old title and `npm test` (links test) passes

## 3. Tarrasch Defense (D4, D5)

- [x] 3.1 Add a fifth question on the Tarrasch Defense to the `faq` of the five Queen's Gambit Declined pages, 40 to 90 words each, written natively, with "3...c5" in the page's notation and the reason the repertoire plays the solid lines; verify `npm run check:content` passes and the built pages' `FAQPage` data holds the question
- [x] 3.2 Add the disambiguating sentence with a link to the Queen's Gambit Declined page of the same language at the end of the Tarrasch chapter's paragraph on the five French Defense pages; verify `npm test` (links test) passes and the link resolves in the built site

## 4. Integration

- [x] 4.1 lint, typecheck and nuxt generate green (`npm run build:release`, which runs `check:seo`), `npm test` green
- [x] 4.2 Every changed page checked in a browser at 375 px and 1440 px: the English Elo calculator, the comparison article in five languages, the Queen's Gambit Declined pages in English and Portuguese, the French Defense pages in English and Spanish

## Workflow follow-up

- Open the PR against `main`, CI green.
- About 4 weeks after deploy, compare in Search Console "fide rating calculator", "best app(s) to learn chess openings" and "tarrasch defense" (impressions, position, pages) with 5 to 13 December.
- Archive `gsc-keyword-opportunities` after merge.
