# Proposal

## Why

Many players looking to improve search for a tool, not an article: "which chess opening should I play", "what is this opening called", "chess training plan", "elo calculator". Free tools answer those searches. Clubs, forums and coaches link to them, and players come back to them, which articles rarely get.

Each tool here also leads somewhere in Caïssio: a recommended repertoire, an opening page, the training plan's opening slot.

## What Changes

- Visitors find a tools page at `/outils/` (`/en/tools/`, `/es/herramientas/`, `/pt-br/ferramentas/`) listing four free tools that run in the browser. None needs an account, stores anything or calls another site.
- **Which opening should I play?** Seven short questions about their games (first move they like, sharp or quiet positions, time for theory, rating band, time control). The answer is one White and one Black repertoire among the app's 12, with the reasons. Each answer links to its opening page and to the app, with that repertoire's key in the referrer. A result can be shared by its URL.
- **Opening name finder.** Paste moves, a PGN or a FEN. The tool names the opening and its ECO code from the lichess opening list (CC0), shows the position, and links to the opening page when the line belongs to one of the 12 repertoires.
- **Training plan.** Enter the hours per week and the days available. The tool lays out a week split between play, tactics, openings, endgames and game analysis, by the rules of the guide on improving at chess: about 4 hours as the guide's typical week, halved with the same proportions when time is short, long games added when there is more. The plan can be printed and shared by its URL.
- **Elo calculator.** Enter a rating, the K factor (with help choosing it) and a list of opponents' ratings and results. The tool shows the expected score, the rating change and the performance rating by the FIDE Rating Regulations, whose edition it names.
- Each tool page explains the method in 300 to 600 words written natively, answers a few questions, and is readable without JavaScript. The tool itself needs JavaScript and says so when it is off.
- The footer links to the tools page. The guides link to the tool that matches them (training plan from the guide on improving, opening finder from the analysis guide).

Out of scope:
- a converter between lichess, chess.com and FIDE ratings (no data to back it);
- tools that call lichess or chess.com from the browser (privacy promise);
- an interactive board or engine analysis;
- recording what visitors enter (only page views are measured, as on every page);
- more than these four tools.

## Capabilities

### New Capabilities
- `free-tools`: the tools page and the four browser tools, their rules, their data, their pages' text and what they link to.

### Modified Capabilities
- `landing-page`: the footer links to the tools page.
- `blog`: the guides on improving and on analysing games link to their matching tool.

## Impact

- Depends on `add-opening-pages` (the quiz and the finder link to opening pages) and `seo-foundations` (translated paths, author, key points).
- New: four tool pages and the tools page in four languages; pure rule modules for the quiz, the training plan and the Elo calculation, with `node --test` tests; an opening list file built from the app repo's `assets/openings/openings.tsv` (lichess chess-openings, CC0), fetched from the same origin by the finder only.
- Changed: footer, the guides on improving and analysing (four languages each), `README.md`.
- JavaScript: each tool page keeps to the home page's 180 KB gzipped budget for what loads without interaction; the opening list loads only once the finder is used.
