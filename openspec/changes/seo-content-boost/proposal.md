# Proposal

## Why

Six days after launch, the Search Console already shows Google ranking the "learn a chess opening" guide at positions 11 to 40 in French, English and Portuguese with no link from other sites, and the French analysis guide at position 6 (5 impressions, 0 clicks). The SEO audit of 2026-12-09 (section 7, "by 23/12") asks for the on-site follow-up: a snippet written for the click on the page nearest to it, more internal links to the cluster Google already likes, thicker tools and blog hubs (123–142 and 220–270 words), and one URL per page where `/index.html` still answers 200 next to `/`.

## What Changes

- A searcher who sees the analysis guide in the results reads a title that promises a 20-minute routine and a description that starts from their situation ("the engine shows where you lost, never why"), in French, English and German; the Spanish and Portuguese guides keep their title and get the same kind of description. The body does not change.
- A reader of any opening page meets, in the paragraph that introduces the chapters, one sentence that links to the guide on learning an opening in the page's language. A visitor of the home page finds the same guide linked from the "learning" feature, in the five languages.
- The tools page and the blog listing end, after their list, with a short "where to start" paragraph (about 80 to 150 words) written natively in each language, that points to the best content: the guide on learning an opening first, then the content that fits each hub (the quiz and the openings hub for tools; the analysis guide, the opening-depth study and the openings hub for the blog).
- A visitor or crawler who opens `/index.html`, `/en/index.html`, `/blog/index.html` or any other `…/index.html` is sent by a 301 to the directory URL (`/`, `/en/`, `/blog/`), query string kept.
- The release build fails, naming the page and the language, when the guide on learning an opening loses its link from the main text (outside navigation lists) of the home page, the openings hub, the tools page, the blog listing or any opening page; and when the tools page or the blog listing loses its "where to start" paragraph.

Out of scope:
- New articles or pages, and any change to the body of the analysis guide.
- Titles and descriptions of other pages: the next round waits for a few weeks of Search Console data (pages at positions 8 to 20).
- Links from other sites, Play Store listing work, `sameAs` profiles (audit section 4).
- Rewriting the related lists of opening pages and articles, which already link to the guide.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `blog`: the analysis guide's title and description are written for the click; the blog listing ends with a "where to start" paragraph.
- `free-tools`: the tools page ends with a "where to start" paragraph.
- `seo`: the guide on learning an opening is linked from the main text of the home page, the openings hub, the tools page, the blog listing and every opening page, and the release build checks it and the hubs' paragraphs.
- `hosting`: any `…/index.html` URL answers a 301 to its directory URL.

## Impact

- Content: front matter of the five analysis guides; the chapters' introduction paragraph of the 60 opening pages; new Markdown pages for the hubs' paragraphs in `content/pages/<language>/`.
- Site: `app/pages/tools/index.vue` and `app/pages/blog/index.vue` (render the paragraph after the list), the home page's learning feature (`app/components/FeatureBlock.vue`, `i18n/locales/*.json`).
- Checks: `scripts/check-seo.mjs` and its tests (cluster links, hub paragraphs).
- Server: `deploy/apache/caissio.app.conf` and `deploy/tests/server-test.sh`. The deploy workflow does not install Apache configuration: once merged, the maintainer re-runs `deploy/setup.sh caissio-deploy.pub` as root on the Pi.
- Builds on PR #46 (`seo-crawl-fixes`, its description length check and Apache changes); this branch starts from it.
