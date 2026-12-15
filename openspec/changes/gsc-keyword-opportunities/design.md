# Design

## Context

The three fixes are content edits in Markdown front matter and body (`content/tools/en/elo.md`, the five comparison articles, ten opening pages). Tool and article pages render their `title` front matter as both the `<title>` and the `h1`, so one field drives both. Opening page questions come from the `faq` front matter and already feed the `FAQPage` structured data. No test pins the current titles. Search Console figures behind each choice are in proposal.md.

## Goals / Non-Goals

**Goals:**
- Match the phrase searchers type in each page's title without changing a URL.
- Answer the "Tarrasch Defense" intent on the page where that opening belongs.

**Non-Goals:**
- No new component, check or script: the existing content, voice and SEO checks cover title length, description length and voice.
- No title change on pages that already rank in the top 10 for their phrase (Spanish and Portuguese Elo calculators, the hubs).

## Decisions

1. **Retitle, keep the slug.** The comparison article keeps `/en/blog/chess-opening-trainer-apps/` and its four translations. Rejected: a slug with "best apps", because it would need five 301 redirects and would reset the article's young ranking signals for a small gain, since Google reads the title and `h1` far more than the slug.

2. **"Best apps" in the title, the question kept in the text.** Titles become, for example, "Best apps to learn chess openings, compared". The opening sentence still answers "which app suits which player", so the "answer first" key points stay true. Rejected: keeping the question form ("Which app…?"), because people search with "best", and it ranks 8 to 11 only from the body text. The comparison stays fair: "best" names the topic, and no app is called the best overall.

3. **English Elo title: "FIDE rating calculator: Elo change and performance".** The current title opens with "FIDE Elo calculator", while English searches use "rating calculator". If the title plus the suffix goes past 60 characters, it is shortened to "FIDE rating calculator: Elo change, performance". The method text gets the phrase once, naturally, in its first paragraph. Rejected: retitling all five languages, because the Spanish and Portuguese pages already rank 2 to 8, and German "Elo-Rechner" matches German searches.

4. **Tarrasch Defense as a question on the Queen's Gambit Declined page, not as a chapter.** The searchers mostly mean 1.d4 d5 2.c4 e6 3.Nc3 c5. That opening belongs to the Queen's Gambit Declined family, so its page is where a reader expects it. One question, the fifth and last one allowed, explains what it is and why the repertoire plays solid ...Be7 lines. Rejected:
   - A Tarrasch Defense chapter or diagram: every line on opening pages must come from the app, and the app has none.
   - A question on the French Defense page: it would strengthen the wrong page for this intent.
   - Its own page: it would be a page with no repertoire behind it, which goes against the opening pages' purpose of leading to the app.

5. **One disambiguating sentence in the French Tarrasch chapter**, with a link to the Queen's Gambit Declined page. It gives Google the relation between the two pages and sends a misled visitor to the right one. It goes at the end of the written paragraph, so the chapter's main line and notes, which come from the app, are untouched.

## Risks / Trade-offs

- [A title change can make rankings swing for a few days while Google recrawls] → URLs unchanged. The pages are notified through the existing IndexNow step on deploy. Review in Search Console about 4 weeks after deploy.
- ["Best" can sound like a sales claim and hit the voice check] → "best" is not on the voice list for any language. The article body keeps its by-player verdicts.
- [The fifth question fills the 3 to 5 limit on the Queen's Gambit Declined pages] → The limit holds. A future question there will have to replace one.

## Migration Plan

Content-only deploy through the usual push to `main`. Rollback is reverting the commit. No redirects.
