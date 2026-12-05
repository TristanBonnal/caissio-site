# Proposal

## Why

Players learning an opening search for it by name ("Caro-Kann", "système de Londres", "defensa francesa"). Those searches are far more numerous than searches for a training method, and they come from people at the exact moment Caïssio helps.

The site has no page for any opening. The app already ships 12 annotated repertoires in four languages: lines, chapter names, move notes and arrows. That material can become the site's largest and most useful set of pages, and every one of them leads to a repertoire the visitor can train the same day.

## What Changes

- Visitors find an openings hub at `/ouvertures/` (`/en/openings/`, `/es/aperturas/`, `/pt-br/aberturas/`). It lists the 12 ready-made repertoires, grouped as White and Black openings, each with its idea in one line, a diagram and a link.
- Each repertoire has its own page under the hub, with a slug in the page language (`/ouvertures/partie-italienne/`, `/en/openings/italian-game/`…). Each page gives:
  - who the opening suits and its idea, with key points at the top;
  - each chapter of the app's repertoire, with its main line, a diagram of its key position showing the app's arrows, the app's notes on the moves, and the plans and usual mistakes in that line;
  - a few questions players ask about the opening;
  - a card "Train these N chapters in Caïssio" that says where to find the repertoire in the app;
  - links to related openings and to the guide on learning an opening.
- Moves are written with the piece letters of the page language, as in the app (Ff5, Bf5, Af5).
- The header menu and the footer link to the hub. The home page's "12 ready-made repertoires" section links to it, and the guide on learning an opening links to it.
- A script imports the repertoires, chapter names, notes and arrows from the app repo, as `import:changelog` and `import:screens` already do, so the lines on the site are the lines in the app.
- Each page is written natively per language, 800 to 1,500 words, in the voice of the guide; the imported material is its skeleton, not its text.

Out of scope:
- pages for single variations, and for openings outside the 12 repertoires;
- statistics from game databases (popularity, win rates);
- an interactive board or a move replayer;
- the app suggesting the repertoire on first launch (app change `open-starter-from-site`); this change only adds the repertoire's key to the referrer, which that change reads;
- the open testing link, which stays as the `openTesting` flag sets it.

## Capabilities

### New Capabilities
- `opening-pages`: the openings hub and one page per ready-made repertoire, in four languages: URLs, content, the link to the app's lines, diagrams, structured data and the call to action.

### Modified Capabilities
- `landing-page`: the header menu and the footer link to the openings hub, the ready-made repertoires section links to it, and a call to action about one repertoire adds its key to the Play Store referrer.
- `blog`: the guide on learning an opening links to the openings hub in its language.

## Impact

- Depends on `seo-foundations`: translated paths, the key points box, the author identity and the `x-default` rule.
- New: an import script reading `assets/starters/*.pgn` and the starter strings of `lib/core/l10n/app_{fr,en,es,pt}.arb` from the app repo into a data file in this repo, with its tests; the hub page and the opening page template; 48 opening texts (12 × 4) and 4 hub introductions; about 70 diagrams (57 chapters and 12 hub entries), shared by the four languages since positions do not change with language.
- Changed: `scripts/render-diagram.mjs` (arrow colors, square highlights from the app's annotations), header menu, footer, features section, the four opening guides, `README.md` (content table).
- Page weight: chapter diagrams of about 100 KB each, lazy-loaded below the first screen; the hub shows light raster thumbnails instead of 12 full SVGs.
