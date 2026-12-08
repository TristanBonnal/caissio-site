# Design

## Context

Requirements are in `specs/`; motivation in proposal.md. Today a tool page (`ToolPage.vue`) ends with its call to action; an opening page ends with a "related" list built from its `related` keys, the guide found by `translationKey`, and the hub. The footer has one column of site links. Only two tool pages (finder, plan) are linked from content, both from guides; the quiz and the Elo calculator are linked only from the header, footer and tools page. Every page is prerendered, and `<main id="main">` wraps the content of every page in the default layout.

## Goals / Non-Goals

**Goals:**
- Every tool reachable in one click from the content that raises its question, in all five languages.
- A guard that keeps it so as content is rewritten or tools are added.

**Non-Goals:**
- Ranking or choosing related tools by relevance: all other tools are listed (four tools, soon five).
- Any change to the look of the related lists beyond reusing the opening and article pages' style.

## Decisions

### D1. Related list on tool pages, after the call to action
The tool page ends with a `nav` like the opening pages' "related" list: the other tools (names from the tools collection, in `toolKeys` order) then the guide. It sits after the call to action, as on article and opening pages, so the Play Store card stays the first thing after the content.
- Rejected: a "next tool" link only. One link per page leaves the calculator with a single inbound link from tools, and readers rarely want the "next" one.
- Rejected: placing the list above the call to action. It would push the Play Store card down on every tool page, against goal #1.

### D2. Tool-to-guide map in the tools registry
`app/utils/tools.ts` gains a map from tool key to the guide's `translationKey` (`quiz` to `guide-opening`, `finder` to `guide-analysis`, `plan` and `elo` to `guide-improve`); the page looks the guide up in the blog collection of its language, as opening pages already do.
- Rejected: a `guide` field in each tool's front matter. The same value would be repeated in twenty files, and a missing one would fail silently in one language.

### D3. The quiz in opening pages' related list, and a sentence in the hub introduction
The quiz joins the opening page's related list as one more line ("Which opening should I play? Take the quiz" in each language); the hub introduction gains one sentence that links to it where it discusses choosing by the positions one likes.
- Rejected: a quiz card or banner in the opening page body. It would compete with the opening's own Play Store call to action, which carries the repertoire's key to the app.
- Rejected: a card on the hub above the groups. The hub's job is the 12 entries; a sentence in the text is enough and costs no layout work.

### D4. Contextual links written in the guides' text
The guide on learning an opening links to the quiz in section 1 (choosing few lines); the guide on improving at chess links to the Elo calculator in "Measure over months". Each language's sentence is written natively, as the existing links to the finder and the plan are.
- Rejected: an automatic "tools" box at the end of every article. It would add the same block to articles where no tool fits (FSRS vs SM-2, the app comparison), and a link inside the sentence that raises the question converts better than a box after the article.

### D5. Footer: a second column for the tools (requirement "Footer tools list")
The footer grid gains a column headed by the tools page's name (itself a link to the tools page) listing each tool by name, built from `toolKeys` and the tools collection, so the converter appears there when it ships without touching the footer. Below 768 px the columns stack.
- Rejected: replacing the "Tools" link of the main column with the list. The spec and the existing scenario expect the tools page link to stay where it is.
- Rejected: listing the 12 openings the same way. That would add 12 links to every page; out of scope here.

### D6. Orphan check on the generated HTML
A check in `scripts/check-seo.mjs`, run on the generated site, collects for each language the links inside `<main>` of every page that is neither a tool page nor the tools page, and fails, naming tool and language, when a tool page has none. Being pure over HTML strings, it is tested with `node --test` on fixtures.
- Rejected: checking the Markdown sources. It would miss links written by templates (the quiz on opening pages) and see links that the build drops.
- Rejected: counting all links on a page. Header and footer link to every tool on every page, so the check could never fail.

## Risks / Trade-offs

- [The footer grows by four or five links on every page and may look heavy on phones] → one column, small text like the existing links, stacked under 768 px; checked at 375 px.
- [Related lists on tool pages repeat the footer's tool links] → the two serve different readers (end of a task versus site navigation); the cost is a few bytes of HTML.
- [Five languages of new sentences to write] → one sentence per guide and one per hub introduction, written natively and checked by the voice check already in `check:content`.

## Migration Plan

Static site, no data: ship in one deploy. Rollback is reverting the commit.
