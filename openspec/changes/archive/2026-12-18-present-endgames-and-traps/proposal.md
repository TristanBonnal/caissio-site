# Proposal

## Why

App 1.1.0, now in closed test, brings 61 endgames trained like openings and two trap repertoires, and its Play listing says so. The home page still shows only the openings, so a visitor who arrives from search or from the listing does not see the app's second pillar, nor the free traps that make a first session fun.

## What Changes

- The visitor scrolling the features meets a new section on endgames, right after the ready-made repertoires: a benefit title, a short text and four bullets (61 classic endings in 9 themes; a lesson, then the ending played against the best defence, judged by the tablebase; reviewed with spaced repetition like the openings; 3 basic endgames free, the 58 others in Pro, that bullet tagged "Pro"), beside the app's own screen of the Lucena lesson, in the page language (English for German).
- The ready-made repertoires section adds, under its two lists of openings, the two trap repertoires, « Pièges avec les Blancs » and « Pièges avec les Noirs » in French and their names in the app's other languages: free, traps to set and traps to avoid, the most played on lichess. They are named without a link (no opening page exists for them).
- The Free/Pro comparison gains an endgames line: "3 basic endgames" in Free, "All 61" in Pro.
- The app screens imported into the site gain the endgame screen, in the four languages the app speaks.
- Copy in the five site languages (French, English, Spanish, Portuguese pt-BR, German), written natively, in the site's own voice (« vous » in French).

Out of scope: the position editor and the first-use guide; the hero, the trust strip (it keeps "12 ready-made repertoires", the openings), the FAQ, the blog articles, the opening pages and the openings hub; pages for the traps.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `landing-page`: the feature sections gain the endgames section; the ready-made repertoires section names the two trap repertoires; the Free/Pro comparison gains its endgames line.

## Impact

- Home page in all five languages; the app's screens under `public/screens/<locale>/` (one more image per app language, about 200 KB each, lazy-loaded below the fold).
- The site's copy files of the five languages and the site's content check.
- Depends on the app repo's `docs/store/screens/<lang>/endgame.png` (committed with app 1.1.0).
