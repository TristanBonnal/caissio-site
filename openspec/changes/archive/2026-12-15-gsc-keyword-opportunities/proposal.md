# Proposal

## Why

Google Search Console on 2026-12-15 (data from 2026-12-05, 813 impressions, 6 clicks, average position 22.8) shows the site technically healthy: 151 pages indexed, the sitemap read without error. The 141 "excluded by noindex" pages are old `/feedback/?from=…` URLs that the site no longer links to, and they need no fix. Three pages show impressions for phrases that their titles miss, so they rank lower than they could:

- `/en/tools/elo-calculator/` sits at position 52 to 80 on "fide calculator", "fide rating calculator" and "elo rating calculator". Its Spanish twin, whose title starts with "Calculadora Elo FIDE", is at position 2 to 3 on the same intent.
- The app comparison article is at position 8 to 11 in four languages on "best app(s) to learn chess openings" and its translations. Its titles ask "Which app…?" rather than using the "best apps" phrase people type.
- "tarrasch defense" (27 impressions, position 6.9) brings up the Portuguese French Defense page. The searchers mostly mean the Tarrasch Defense of the Queen's Gambit Declined (3...c5). No page names that defence. The French pages call their 3.Nd2 chapter "Tarrasch", which invites the mix-up.

## What Changes

- A visitor searching for a FIDE rating calculator in English finds a page whose title and `h1` say "FIDE rating calculator", and whose method text and questions use that phrase.
- The app comparison article's title and `h1` in the five languages say "best apps to learn chess openings" in the language's own words, e.g. "Best apps to learn chess openings, compared". Its URLs and its facts' check date stay the same.
- Each Queen's Gambit Declined page (5 languages) answers, in a fifth common question, what the Tarrasch Defense (3...c5) is and why the app's repertoire plays the other lines. Each French Defense page (5 languages) adds one sentence to its Tarrasch chapter: it says that this chapter is the French Tarrasch Variation (3.Nd2), not the Tarrasch Defense, and links to the Queen's Gambit Declined page.

Out of scope:
- Internal links to `/es/aperturas/`: the Spanish hub is already linked from five pages (two guides, the comparison article, the blog and tools introductions), and it ranks 9.7 on "aperturas". Nothing to add.
- The 141 noindex feedback URLs: no site change. Google will drop them as it recrawls.
- Getting backlinks (0 external links today), the main lever: it is off-site work for the maintainer.
- New pages, new repertoires or a Tarrasch Defense chapter: every line on opening pages comes from the app, and the app has no Tarrasch Defense repertoire.
- URL changes: slugs stay as they are, so no redirects are needed.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `free-tools`: the English Elo calculator page's title and `h1` carry the phrase "FIDE rating calculator".
- `app-comparison`: the article's title in each language carries the language's "best apps to learn chess openings" phrase.
- `opening-pages`: the Queen's Gambit Declined pages explain the Tarrasch Defense in a question, and the French Defense pages' Tarrasch chapter tells the two apart and links to them.

## Impact

- Content only: `content/tools/en/elo.md`; `content/blog/{fr,en,es,pt-br,de}/` comparison articles (`title`, possibly the first sentence); `content/openings/*/` Queen's Gambit Declined and French Defense pages in five languages.
- Checks: the existing content, voice and SEO checks (`npm run check:content`, title length ≤ 60 with the suffix, description 120 to 160) must pass. Tests that pin those titles, if any, are updated.
- No code, URL, sitemap or structured-data change beyond the new titles and FAQ entries, which `FAQPage` already renders.
