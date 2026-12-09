# Proposal

## Why

The Search Console (5 to 7 December, 115 impressions) shows Google testing the site on queries it answers only in part: "how to practice / study / master chess openings" (positions 17 to 23) all land on the guide on learning an opening, which has no section on memorising, on how many openings to know or on how long it takes; "aperturas" puts the Spanish openings hub at position 9 although the hub is a list with a 250-word introduction; the English guide on improving sits at position 8.4 with no click. The brand also collides with caissio.com on the query "caissio", which visitors type without the diaeresis. The SEO analysis of 2026-12-09 groups these as "lot 1": on-site changes that pay off before any link is earned.

## What Changes

- A searcher who types "caissio" sees the site named Caïssio in the results: every page tells search engines that "Caissio" is another name of the site.
- A reader of the guide on learning an opening finds, after the method, a "common questions" section that answers how to memorise openings, how many openings to learn and how long it takes, in the five languages. The guide's title starts with the plural search phrase people type ("How to learn chess openings", "Comment apprendre les ouvertures aux échecs"…) and still promises that the lines stay.
- A searcher who sees the guide on improving at chess reads a description that starts from their situation (they play a lot, their rating does not move) and names the weekly plan; the English title says "weekly training plan".
- A visitor of an openings hub finds, after the two groups of openings, a short guide: the types of openings (open, semi-open, closed, flank) with each of the 12 openings placed and linked, which openings suit a beginner, and 3 to 5 common questions. It is in the five languages, readable without JavaScript.
- The release build fails when a hub loses its guide or its links to the 12 opening pages, when the guide on learning an opening loses its questions, and when a page's site name loses its alternate name.

Out of scope:
- New openings, variation pages and new articles (lots 2 and 3 of the analysis).
- The body of the improvement guide and the six method sections of the learning guide; slugs stay as they are.
- Links from other sites, the Play Store listing, `sameAs` profiles.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `seo`: the `WebSite` structured data carries `alternateName` "Caissio" on every page, and the release build checks it.
- `blog`: the guide on learning an opening gets a plural search-phrase title and a common questions section (shown and in the structured data); the improvement guide gets a description written for the click and, in English, a new title.
- `opening-pages`: each openings hub ends with a guide section (types of openings, openings for beginners) and common questions, checked by the release build.

## Impact

- Content: front matter of the five learning guides and five improvement guides; new `content/pages/<language>/openings-guide.md` in five languages.
- Site: `content.config.ts` (optional `faq` on articles and pages), `app/pages/blog/[slug].vue` (questions section and `FAQPage`), `app/pages/openings/index.vue` (guide section and `FAQPage`), the `WebSite` definition (`app/pages/index.vue` and the site-wide schema), `i18n/locales/*.json` for the questions heading if a key is missing.
- Checks: `scripts/check-seo.mjs`, `scripts/hub-content.mjs`, `scripts/check-content.mjs` and their tests.
- No server or deploy change.
