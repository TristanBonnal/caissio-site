# Design

## Context

Articles are Markdown files under `content/blog/<locale>/<slug>.md` with front matter `title`, `description`, `date`, `translationKey` (and optional `updated`, `cover`); translations are linked by `translationKey`. The FSRS article runs about 1,000 words in French and English. Numbers must cite their source (blog content rules). The app's features to mention are in its README and store listing: repertoire training with FSRS-6, whole variations, offline Stockfish analysis, PGN import, lichess and chess.com game import. The voice guide (`docs/voice.md`) comes from `refine-editorial-voice`.

## Goals / Non-Goals

**Goals:**
- Guides useful without the app; the app appears where it fits.
- Each language written natively from one outline, with its own search phrasing in title and slug.

**Non-Goals:**
- Covers for each article (the listing already handles articles without a cover).

## Decisions

### D1. One outline, four native texts
Each guide gets an outline (sections, the position(s) to show, the one method the reader leaves with, where the app fits, sources for any number) written once in the task notes; each language is written from it, with titles and slugs chosen for that language's searches:

| Guide | fr | en | es | pt-br |
|---|---|---|---|---|
| Opening | apprendre-une-ouverture-aux-echecs | how-to-learn-a-chess-opening | como-aprender-una-apertura-de-ajedrez | como-aprender-uma-abertura-de-xadrez |
| Analysis | analyser-ses-parties-d-echecs | how-to-analyze-your-chess-games | como-analizar-tus-partidas-de-ajedrez | como-analisar-suas-partidas-de-xadrez |
| Improve | progresser-aux-echecs | how-to-improve-at-chess | como-mejorar-en-ajedrez | como-melhorar-no-xadrez |

The FSRS article keeps the slug `fsrs-vs-sm-2` in Spanish and Portuguese.
- Rejected: translating the French text — machine-literal copy, and the wrong search phrases per language.

### D2. Diagrams generated from FEN as SVG
`scripts/render-diagram.mjs <fen> <out.svg> [--flip] [--arrow e2e4]` draws an 8 × 8 board with the app's Harbor board colours, coordinates and optional arrows, all vector, and the pieces of Caïssio's own set. That set exists only as raster artwork (WebP up to 512 px in the app repo): it is copied once into `scripts/assets/pieces/` at 256 px, which keeps a 72-unit square sharp up to a 3.5× density, and each piece type used is embedded once in the SVG as a WebP data URI and placed with `<use>` (about 100 KB for a full position, lazy-loaded). Diagrams are written to `public/blog/diagrams/<slug>-<n>.svg` and used as Markdown images with alt and caption; a `ProseImg` override serves SVG images as they are, outside the image optimiser.
- Rejected: a public-domain vector set (Rhosgfx, tried first) — sharp and light (about 6 KB gzipped) but off the app's look, which the maintainer rejected. An HTML board component with shared piece files — lighter across many diagrams, but a component and a markup format to maintain for a static figure.
- Rejected: screenshots of lichess boards — third-party artwork and raster images. An interactive board component — JavaScript on article pages for a static figure, against the JS budget.

### D3. Where the app appears
Each guide mentions the app once in the body, at the step it serves (opening guide: spaced review of whole variations; analysis guide: checking the opening against the repertoire and offline Stockfish; improve guide: openings slot of the weekly plan), plus the standard end card. No claim beyond the app repo's README and store listing.
- Rejected: a CTA in every section — readers searching a method leave on a sales pitch.

### D4. Sources
Claims with numbers cite public sources (studies on spaced repetition, the FSRS benchmark, published rating statistics) inline; method advice without numbers needs none. No invented statistics, no quotes attributed to players without a source.

## Risks / Trade-offs

- [Advice that a strong player finds wrong] → each guide's chess content is checked against standard references (named in the task notes) and every move sequence is verified with a chess engine or library before its diagram is drawn.
- [Twelve long texts cost review time] → outlines reviewed first; texts in one language reviewed and corrected before the three others are written from the same outline.
- [Piece set license] → the Caïssio set is the maintainer's own work, reserved to the app; the legal notice now reserves it to the app and its website.
- [Diagram weight] → about 100 KB per full-position diagram (base64 WebP does not gzip); diagrams load lazily, below the article's first screen.
