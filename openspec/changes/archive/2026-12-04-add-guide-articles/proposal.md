# Proposal

## Why

The blog has one article, in French and English, and Spanish and Portuguese visitors find "articles coming soon". The questions players actually search for (how to learn an opening, how to analyse a game, how to improve) bring the traffic that the launch plan counts on, and each is a natural place to show where Caïssio fits in a player's training.

## What Changes

- Readers find three new guides in each of the four languages: how to learn a chess opening, how to analyse your games, and how to improve at chess. Each gives a method a club player can apply this week, with board diagrams where a position matters, and ends with the Caïssio card.
- The FSRS vs SM-2 article is also published in Spanish and Portuguese, so every blog has four articles.
- The guides link to each other and to the FSRS article where they touch the same subject; the app is mentioned where it really helps (repertoire training, offline Stockfish analysis, PGN import), never as the answer to everything.
- Articles follow the voice guide of the previous change.

Out of scope: more articles, comments, newsletter, an editorial calendar; editing articles in Studio (separate change).

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `blog`: adds the three guide articles and their diagrams, and publishes the first article in all four languages.

## Impact

- Content: 3 new articles × 4 languages and 2 translations of the FSRS article under `content/blog/`.
- New: `scripts/render-diagram.mjs` (board diagrams from FEN as SVG) and diagrams under `public/blog/`.
- Depends on `refine-editorial-voice` (voice guide) being applied first.
