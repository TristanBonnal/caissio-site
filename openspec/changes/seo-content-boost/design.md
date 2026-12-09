# Design

## Context

Requirements are in `specs/`; motivation in proposal.md. Today:
- Article titles are the `h1` and, with " | Caïssio", the `<title>`; `npm run check:content` caps descriptions at 155 characters and `check:seo` (PR #46) requires 120 to 160 on the built page.
- The guide on learning an opening is linked in prose from the other guides, the openings hub introduction and the quiz page; opening pages link it only in their related list (a `nav`), the home page, the tools page and the blog listing not at all (the listing has it as one card among six).
- Every opening page in a language introduces its chapters with the same sentence ("Les cinq chapitres ci-dessous suivent le répertoire prêt de Caïssio…"), only the number changes.
- The tools page renders `content/pages/<language>/tools.md` above the tool cards; the blog listing has an `h1` and an i18n introduction above the cards, nothing below.
- Apache serves `index.html` through `DirectoryIndex`, so `/index.html` answers 200. The Pi has `mod_rewrite` enabled (the container test reproduces it), but `deploy/setup.sh` does not check for it.

## Goals / Non-Goals

**Goals:**
- Copy written natively in five languages, checked by the voice check, with links where a reader would want them.
- Guards in the release build, so later rewrites do not silently drop the cluster links or the hub paragraphs.

**Non-Goals:**
- A generic word-count rule for every page; only the two thin hubs get a paragraph.
- Changing the look of the hubs beyond one prose section in the existing `prose-site` style.

## Decisions

### D1. Analysis guide snippet
Titles (with the template's " | Caïssio"): "Analyser ses parties d'échecs en 20 minutes" (53), "How to analyse your chess games in 20 minutes" (55), "Schachpartien analysieren in 20 Minuten" (49). Spanish and Portuguese keep theirs: "en 20 minutos" / "em 20 minutos" would take them to 61 characters. The five descriptions (142 to 152 characters) open on the engine that shows where, never why, then the five-step routine with the engine last, then the payoff (the mistake does not come back). Example, French: "Le moteur vous dit où vous avez perdu, jamais pourquoi. Une routine en cinq étapes, sans moteur d'abord, pour que la même erreur ne revienne pas."
- Rejected: "… : la méthode en 5 étapes" titles. Over 60 characters in French, and "20 minutes" is the more concrete promise (the body says "Comptez vingt minutes").
- Rejected: touching the slug or the `h1` separately from the title. The slug ranks already; the `h1` follows the title, as on every article.

### D2. One sentence in each opening page's chapters introduction
The sentence that announces the chapters gains a second sentence, the same in the 12 pages of a language, linking the guide with its keyword as anchor ("…suivez la méthode de notre guide pour [apprendre une ouverture aux échecs](/blog/apprendre-une-ouverture-aux-echecs/)."). Applied by hand to the 60 Markdown files, since the paragraph is identical.
- Rejected: a template sentence in the opening's call-to-action card. It would compete with the Play Store badge, the page's goal, and sit outside the prose.
- Rejected: a bespoke sentence per opening. Sixty texts for the same message; the paragraph that introduces "how this page teaches the lines" is already the natural place.

### D3. Home page: a sentence under the "learning" feature
The learning feature (shown, then replayed from memory) ends with one sentence whose `{guide}` slot is a link to the guide, like the starters feature ends with its hub link. Keys `features.items.learning.guide` (the sentence) and `guideLink` (the anchor) in five languages. The site leaves vue-i18n's `<i18n-t>` out of the bundle (`i18n.bundle.fullInstall: false`), so the component translates the sentence with a private-use character as the slot and splits around it.
- Rejected: turning `fullInstall` back on for one sentence. It adds vue-i18n's global components to every page's JavaScript.
- Rejected: a link in a FAQ answer. FAQ answers feed the FAQPage JSON-LD as plain text, and the FAQ is about the app.
- Rejected: the hero. It has one job, the Play Store button.

### D4. Hub paragraphs as Markdown pages rendered after the list
`content/pages/<language>/tools-start.md` and `blog-start.md` (title, `updated`, body with a `##` heading and one or two paragraphs), rendered after the cards in a `<section data-hub-start>` with `ContentRenderer`, in the `prose-site` style. Links are written in Markdown, as in `openings.md`.
- Rejected: i18n strings. Long text with several links in JSON is hard to review and loses Markdown links.
- Rejected: appending to `tools.md`. It renders above the cards and would push the four tools below the fold on phones.

### D5. Checks on the built HTML
Two pure functions in `scripts/check-seo.mjs`, tested on fixtures with `node --test`, run by `main()`:
- `clusterLinkFaults(pages, guides)`: for each language, the home page, the openings hub, the tools page, the blog listing and every opening page must link the guide's path from a `<p>` inside `<main>`, `<nav>` elements removed first. A `<p>` holds no block element, so this counts sentences and leaves out cards (the link wraps the `<p>`) and related lists.
- `hubStartFaults(pages, hubs)`: the tools page and blog listing of each language must have a `<section data-hub-start>` with at least two links.
The guide paths per language are a constant beside `openingHubs`. Word counts (80 to 150) are checked on the Markdown sources by a `node --test` test, since the voice check already reads the sources.
- Rejected: counting links anywhere in `<main>`. The blog card and the related list would satisfy it, and the check could not fail where it matters.

### D6. 301 for `…/index.html` with mod_rewrite on the request line
```
RewriteEngine On
RewriteCond %{THE_REQUEST} "^\S+ (/(?:[^?\s]*/)?)index\.html[?\s]"
RewriteRule ^ %1 [R=301,L,NE]
```
`THE_REQUEST` is the client's request line, so the internal lookup `DirectoryIndex` makes for `/` never matches and cannot loop; the query string is kept by default; `NE` keeps an already-encoded path as sent. `deploy/setup.sh` fails early with "enable mod_rewrite (a2enmod rewrite)" when `a2query -m rewrite` says it is off, instead of letting `apache2ctl configtest` reject the site.
- Rejected: `RedirectMatch 301 ^(.*/)index\.html$ $1`. mod_alias can also act on the sub-request that `DirectoryIndex` makes for `/index.html`, and mod_dir passes a redirect from that sub-request to the client: `/` risks redirecting to itself. Matching the request line removes the question.
- Rejected: leaving it to the canonical tag (PR #46's choice). It works, but a 301 consolidates signals at once and keeps the duplicate out of crawl reports.

## Risks / Trade-offs

- [A title change can move a page that already ranks 6th] → the search phrase stays at the start, unchanged; the Monday Search Console review compares clicks and position in two weeks.
- [The same sentence on 12 pages of a language reads as boilerplate to a crawler] → one sentence in pages of 1,500+ words; the anchor is the guide's keyword, which is the point.
- [mod_rewrite missing on a future server] → `setup.sh` says so before touching the site; the container test enables it as the Pi does.

## Migration Plan

Content and checks ship with the next deploy. The Apache rule needs `sudo deploy/setup.sh caissio-deploy.pub` on the Pi after merge, then `curl -sI https://caissio.app/index.html` must show `301` and `location: https://caissio.app/`. Rollback: revert the commit and re-run `setup.sh`.
