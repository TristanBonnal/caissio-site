# Proposal

## Why

The four free tools are reached almost only through the header and footer link to the tools page. A tool page links back to the tools page and nowhere else, no opening page links to a tool, and two tools (the opening quiz and the Elo calculator) get no link from any article or opening page. Search engines read this as pages of little weight, and visitors who would need a tool at the moment they read about it never see it. The tools are the site's main source of search traffic outside the articles; each one that is found leads to a Play Store button.

## What Changes

- A visitor who finishes with a tool sees, below its call to action, links to the other tools and to the guide that goes with it (quiz: learning an opening; finder: analysing your games; training plan and Elo calculator: improving at chess).
- A visitor on any opening page or on the openings hub is offered the opening quiz ("which opening should I play?") beside the related openings.
- A reader of the guide on learning an opening meets a link to the quiz where the guide discusses choosing lines; a reader of the guide on improving at chess meets a link to the Elo calculator where it discusses measuring progress.
- The footer of every page lists each tool by name, under the link to the tools page.
- The build fails when a tool page, in any language, is linked from no article and no opening page inside the page's main content, so that no tool becomes an orphan again when content changes.

Out of scope:

- The rating converter between lichess, chess.com and FIDE (change `add-rating-converter`), which will join these links when it ships.
- A tools section on the home page: the home page leads to the Play Store, and its order of sections stays as it is.
- The header menu, which keeps its single link to the tools page.
- Links from tool results (quiz recommendations, finder matches), which already lead to opening pages.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `free-tools`: tool pages link to the other tools and to their guide; each tool page is linked from articles or opening pages, checked at build.
- `opening-pages`: the openings hub and each opening page link to the opening quiz.
- `landing-page`: new requirement, the footer lists each tool by name.

## Impact

- Tool page template and the tools registry (a guide per tool), the opening page's related links, the footer.
- Content in five languages: the openings hub introduction, the guide on learning an opening, the guide on improving at chess; interface strings for the new link labels.
- `scripts/check-seo.mjs` (or a sibling check) and its tests, run on the generated site.
- No new JavaScript on any page; every link is in the prerendered HTML.
