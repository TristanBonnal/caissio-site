# Design

## Context

Requirements are in `specs/`; motivation in proposal.md. Today:
- `nuxt-schema-org` adds a `WebSite` node to every page from the site config (`name: 'Caïssio'`, one `@id` per language, linked by `translationOfWork`); the home pages also call `defineWebSite({ name, inLanguage })` in `app/pages/index.vue`. Nothing sets `alternateName`.
- Opening pages and tool pages already carry `faq` (3 to 5 `{ q, a }`) in their front matter, render it as an `h2` and `h3`/`p` pairs in `prose-site`, and type their `WebPage` `['WebPage', 'FAQPage']` with one `defineQuestion` per item. Articles (`blogSchema`) and Markdown pages (`pageSchema`) have no `faq`.
- The openings hub renders `content/pages/<language>/openings.md` above the two groups; the tools page and blog listing render a `*-start.md` page after their cards in `<section data-hub-start>` (seo-content-boost D4), checked on the sources by `scripts/hub-content.mjs` (word counts, links) and on the built HTML by `scripts/check-seo.mjs`.
- `npm run check:content` caps titles at 60 characters with " | Caïssio" and descriptions at 155; `check:seo` wants 120 to 160 on the built page.

## Goals / Non-Goals

**Goals:**
- Reuse the opening pages' question pattern (front matter `faq`, same markup, same JSON-LD) instead of inventing a second one.
- Guards on the sources (fast, in `check:content`) and on the built HTML (in `check:seo`), as for the hub paragraphs.

**Non-Goals:**
- Migrating the opening and tool pages to the new questions component; they keep their markup.
- A `faq` on every article; only the learning guide gets one now, the field stays optional.

## Decisions

### D1. `alternateName` once, site-wide
One `useSchemaOrg([defineWebSite({ alternateName: 'Caissio' })])` in the default layout, which every page uses. `nuxt-schema-org` merges nodes that resolve to the same `@id`, so the node keeps its per-language `@id`, `name`, `inLanguage` and `translationOfWork`. The home page's own `defineWebSite` stays as it is.
- Rejected: adding `alternateName` only in `app/pages/index.vue`. Google reads the site name from the home page, but the spec asks every page, and a per-page call would drift.
- Rejected: `schemaOrg.identity` or site config. They describe the Organization and the site's name; the module has no site-config field for an alternate name.
- If the merge turns out not to apply on a page (checked by D5), the fallback is the same call in `app/app.vue`.

### D2. Learning guide titles
Titles (with " | Caïssio", at most 60): "Comment apprendre les ouvertures aux échecs" (53), "How to learn chess openings and remember them" (55), "Cómo aprender aperturas de ajedrez sin olvidarlas" (59), "Como aprender aberturas de xadrez sem esquecer" (56), "Schacheröffnungen lernen und behalten" (47). Each starts with the plural phrase the Search Console shows people typing ("learn chess openings", "comment apprendre les ouvertures aux échecs", "aprender aberturas de xadrez"); the second half keeps the old promise (the lines stay). French has no room for it: "… et les retenir" reaches 68. Descriptions stay. The `updated` date moves to the merge date.
- Rejected: changing the slugs to the plural. The pages are indexed and ranking at 28 to 46; a redirect would reset them for a small gain.
- Rejected: "How to memorize chess openings" as the English title. It is one of several query variants and narrows the page to rote learning, which the guide argues against; "memorise" goes in a question instead.

### D3. Questions on articles and hub, one component
- `blogSchema` and `pageSchema` gain an optional `faq` (same zod shape as openings: 3 to 5 `{ q, a }`).
- A `CommonQuestions` component renders the `h2` (i18n key per context: `blog.questions`, `openings.questions`) and the `h3`/`p` pairs in `prose-site`, the markup of the opening pages.
- `app/pages/blog/[slug].vue`: when the article has `faq`, it renders `CommonQuestions` after the body and before the Play Store card, adds `defineWebPage({ '@type': ['WebPage', 'FAQPage'] })` and one `defineQuestion` per item. Articles without `faq` render and declare nothing new.
- Questions of the learning guide (4 per language, written natively): how to memorise openings without learning by heart; how many openings to learn (one first move with White, one answer to 1.e4 and to 1.d4, as the guide says); how long learning one takes, answered with the opening-depth study (named, no link: the move where players of each rating leave theory sizes what there is to learn); how often to review (the FSRS schedule, as in the FSRS article).
- Rejected: questions written as `##`/`###` in the Markdown body. No JSON-LD without parsing the body, the body's 1,000 to 2,000-word limit would count them, and they could not be checked as items.
- Rejected: a FAQ on every article. Most articles answer one question already; adding questions for the sake of it reads as padding.

### D4. Hub guide as a Markdown page after the groups
`content/pages/<language>/openings-guide.md` (title, `updated`, `faq`, body with the two `##` sections), rendered by `app/pages/openings/index.vue` after the groups in `<section data-hub-guide>` with `ContentRenderer`, followed by `CommonQuestions` in `<section data-hub-questions>`. The hub's `defineWebPage` becomes `{ '@type': ['CollectionPage', 'FAQPage'] }` with the `ItemList` unchanged, plus one `defineQuestion` per item.
- Types of openings, fixed for all languages: open games (Italian Game, Ruy Lopez, Open Games 1…e5), semi-open defences (Caro-Kann, Sicilian Najdorf, French Defense, and "1.e4: Alapin and Advance" as White's answer to the Sicilian and French), closed games (Queen's Gambit, Queen's Gambit Declined, Slav Defense, London System), flank openings (English Opening). Links use the opening's name in the page language as anchor.
- Beginners: the guide names openings whose plans repeat and whose traps are few (London System, Italian Game, 1…e5, Caro-Kann) and says why the Najdorf waits. It stays in the site's voice (`docs/voice.md`) and adds no claim about the app.
- Hub questions (3 to 4, natively): what is the best opening (none; the one whose positions you like), what to play with Black against 1.e4 and 1.d4, which opening is played most at each level (from the opening-depth study, named), whether to learn several openings at once.
- Rejected: appending to `openings.md`. It renders above the groups and would push the 12 openings below the fold on phones.
- Rejected: a separate "types of openings" page. A new thin URL competing with the hub for "aperturas"; the hub is the page Google already tests on that query.

### D5. Checks
- Sources (`scripts/hub-content.mjs`, run by `check:content`, tested with `node --test`): `openings-guide.md` of each language has 300 to 500 written words (`writtenWords`, as for the start paragraphs), links each of the 12 opening pages of its language (paths built from `content/openings/<language>/*.md`), and its `faq` has 3 to 5 items; the learning guide of each language (`translationKey: "guide-opening"`) has a `faq` of 3 to 5 items.
- Built HTML (`scripts/check-seo.mjs`, pure functions tested on fixtures, run by `main()`): `siteNameFaults(url, html)` on every sitemap page (a `WebSite` node with `alternateName` "Caissio" in the JSON-LD graph); `hubGuideFaults(pages, hubs)` per language (a `<section data-hub-guide>` linking 12 distinct pages under the hub, and a `<section data-hub-questions>` with 3 to 5 `h3`).
- Rejected: only the source check. The built-HTML check also catches a rendering regression (the section not rendered, the links rewritten), as for the start paragraphs.

### D6. Improvement guide snippet
English title "How to improve at chess: a weekly training plan" (57 with the suffix). Five descriptions (120 to 155) opening on the situation, then the plan: "You play every day and your rating won't move? A weekly plan of games, tactics, openings, endgames and analysis, so that each loss teaches you something." (153). The other languages keep their title; the French one would exceed 60 with "d'entraînement".
- Rejected: a new title in every language. Only the English page has data (position 8.4, no click); the others have none yet.

### D7. OG image render timeout for local builds
The release build failed on a Windows machine, on `main` as well, with about 80 Open Graph images answering 408: `nuxt-og-image` gives each render 15 s, and ~150 images render in parallel during prerender. `ogImage.security.renderTimeout` goes to 60 s. With `zeroRuntime`, images render only at build time, so the longer limit has no effect on the served site.
- Rejected: `nitro.prerender.failOnError: false`. It would also hide real prerender errors.
- Rejected: building only in CI. The tasks ask for a green local `build:release` before the PR.

## Risks / Trade-offs

- [A title change can move a page that ranks] → the learning guides rank at 28 to 46 and the improvement guide's title keeps its phrase at the start; the Monday Search Console review compares the two weeks before and after.
- [Google shows FAQ rich results only for a few sites] → the questions are for readers and for the query variants they answer; the JSON-LD costs nothing and matches what the opening pages already do.
- [The schema merge in D1 adds `alternateName` to one node but leaves another `WebSite` without it] → the built-HTML check fails on any page whose graph lacks it.
- [Hub pages grow below the list] → the list stays first, as today; the guide and questions are prose after it.

## Migration Plan

Content, components and checks ship with the next deploy; IndexNow submits the changed pages. No server change. Rollback: revert the merge commit.
