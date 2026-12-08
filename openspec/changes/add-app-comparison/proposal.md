# Proposal

## Why

When a player asks a search engine or an AI assistant "which app should I use to learn my chess openings?", the answer is built from pages that compare the candidates. Caïssio has no such page, so it is absent from those answers. The site's logs show AI crawlers (ClaudeBot, GPTBot, OAI-SearchBot, PerplexityBot, ChatGPT-User) already read the site, and Perplexity already sends visitors: a factual, sourced comparison gives them a page worth quoting, and gives a player a fair reason to try Caïssio.

## What Changes

- The blog publishes, in French, English, Spanish, Portuguese and German, an article comparing five apps for learning chess openings: Caïssio, Chessable, Chessbook, Listudy and Chess Prep Pro. A reader gets, in the key points, which app suits which kind of player, then one table comparing the apps on the same criteria, then a short section per app saying when it is the better choice.
- Every fact about another app links to that app's own page or store listing and carries the date it was checked; a fact the publisher does not state reads "not stated" rather than being guessed. The article states Caïssio's own limits (Android only, no web app) as plainly as the others'.
- The guide on learning an opening and the FSRS vs SM-2 article link to the comparison in each language.
- The content check warns when the comparison's facts were last checked more than 180 days before the build.

Out of scope:

- Comparison pages per competitor ("Caïssio vs Chessable"), a comparison landing page outside the blog, and apps other than the five named.
- Ratings, scores, stars or a declared overall winner; screenshots of other apps.
- Off-site work (mentions on forums, directories and review sites), which the maintainer does by hand.
- The header and its menu (change `refine-header-navigation`).

## Capabilities

### New Capabilities

- `app-comparison`: the comparison article of chess opening apps, its criteria, how its facts are sourced, dated and kept current, its fairness rules, and the links that lead to it.

### Modified Capabilities

None. The article follows the existing `blog` requirements (article page, translations, content rules, external links in a new tab).

## Impact

- Five Markdown articles under `content/blog/<lang>/` sharing one `translationKey`, and links added to ten existing articles (opening guide and FSRS article, five languages each).
- The content check script (date warning).
- Sources: the app repo's README, specs and `docs/LAUNCH.md` competitor table (checked 2026-10-30) as a starting point, re-checked on each publisher's site and store listing at writing time and kept with their URLs in `docs/app-comparison-sources.md`.
- IndexNow submits the five new URLs and the ten changed articles on publication.
