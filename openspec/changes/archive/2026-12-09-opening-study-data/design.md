# Design

## Context

Requirements are in `specs/`; motivation in proposal.md. Today:
- `npm run study:opening-depth -- <month>` streams a month of the lichess database once. Workers replay with chess.js only the book games (both players 2200+) and a 1-in-11 sample chosen by game id. They keep each sampled game's position hashes for its first 40 plies (counters ignored, so transpositions hash alike). At the end, `summarize()` turns the samples into `leaving`, `leaverScore` and `openings`. The `openings` figures are ranked by lichess family name (top 10 per band), which is why the Najdorf, the London or the Slav have no figure. The run is deterministic.
- `app/data/starters.json` holds the app's 12 repertoires. Each has a `key`, a `side`, and a `diagram` with the `fen` and `ply` of the position the app shows for it. Opening pages already draw that position as their diagram.
- Study articles name their aggregates file in front matter (`study: "opening-depth-2026-11"`). The page loads it, provides it to `::study-chart` and `:study-value` (which throws at build time on a missing path), lists the CSV files from `studyCsvNames`, and describes them as a `Dataset`. Charts are SVG strings built in `app/utils/studyCharts.ts`, 400 units wide, followed by a table.
- An opening page renders its Markdown (intro, then one `::opening-chapter` per chapter) and then the questions, from `app/pages/openings/[slug].vue`. Moves are shown with `formatLine()` (German piece letters in German).

## Goals / Non-Goals

**Goals:**
- One run of the existing pipeline produces the new figures without slowing it down, and leaves the published figures untouched.
- Text and figures cannot disagree: every number on the page, in prose or table, is read from the aggregates file at build time.

**Non-Goals:**
- Changing the study's filters, bands, book definition or sample rate.
- A figures section in the study article; the study only gains the CSV file and its `Dataset` distribution.

## Decisions

### D1. One position per repertoire: the app's diagram
A game counts for a repertoire when one of its first 40 positions has the same hash as the repertoire's `diagram.fen`. The hash is computed the way the worker computes it, so games that transpose count too. For example, the London is "1.d4 d5 2.Bf4" and the Najdorf is "…5.Nc3 a6". The moves shown on the page are the first `diagram.ply` moves of the repertoire's first chapter, formatted with `formatLine()`.
- Rejected: lichess `Opening` names (what `openings` uses). They are families: "London System" and "Slav Defense" fall outside the top 10, and no name covers "1.e4 Alapin and Advance".
- Rejected: a set of positions per page (each chapter's line). It gives figures readers cannot tie to one diagram, and is out of scope.
- Consequence: for `english` and `e4_others`, whose diagram is after one move, the figures describe 1.c4 and 1.e4 games. The page names the position, and the sentences say so.

### D2. Computed from the sample, in the same pass
`SampleStore.games()` also yields each sampled game's hashes. `summarize()` takes an optional `repertoires` list (`{ key, side, hi, lo }`) and, for each game, checks its hashes once against the list. Each repertoire gets per-band counts, the side's score, and a histogram of leaving moves. These reuse `ratingBand`, `leavingMove`, `quantiles` and `wilson` and the `thin` rule. No worker changes.
- Rejected: counting over all 57.7 million kept games. Workers only replay sampled and book games, and replaying every game with chess.js would multiply the run time several times over.
- Rejected: a second script with its own pass. It would download the month again, and its sample could drift from the study's.
- The existing outputs of `summarize()` are computed exactly as before, and the new key is added last. A test on the fixture PGN checks that the summary without `repertoires` and the one with it agree on every other key. After the real run, a script compares the rebuilt file, minus `repertoires`, with the committed file.

### D3. Shape of the figures
`repertoires` is an object keyed by repertoire key, so prose paths read well:
`{ caro_kann: { side: "black", fen, ply, bands: [{ band, n, share, score, low, high, q1, median, q3, stillInBook } | { band, n, tooFew: true }] } }`.
- `share` is the percentage of the band's sampled games.
- `score` is the side's score in percent, with its Wilson interval.
- The quartiles are in moves, as in `leaving`.
- Example prose: `:study-value{of="repertoires.caro_kann.bands.4.share" format="percent"}`.
- `repertoires.csv` has one row per repertoire and band: `repertoire, side, position_fen, rating_band, band_games, games, share_pct, side_score_pct, ci95_low_pct, ci95_high_pct, q1_move, median_move, q3_move, still_in_book_pct, note`. It carries the same license and definition lines as the other files. `studyCsvNames` gains it, so the study's downloads list and its `Dataset` pick it up.
- Rejected: an array of repertoires. Paths like `repertoires.6.bands.4` would make the prose unreadable and break silently when the order changes.

### D4. The section is a content block written in each opening's Markdown
Each opening file ends its body, after the last chapter, with:
```
::opening-figures
Two or three sentences with :study-value{…} numbers.
::
```
The block renders:
- an `h2` from i18n ("{opening} on lichess, by rating");
- the counted position and the note on move orders;
- the slot (the sentences);
- the chart;
- the table: band, games, share, the side's score and the median exit move. The score's interval and the quartiles stay in the CSV, so that the five columns fit a 375 px screen;
- the source line.

It reads the repertoire key from the page (`page.key`). It finds the study's file and methods link through the study article in the page's locale (`translationKey: "study-opening-depth"`, its `study` field and path). The methods anchor is an i18n key (`openings.figures.methodsAnchor`: "methods", "méthode", "método", "methode"), the id the study's methods heading gets in each language; `check:seo` fails if the link leaves the study article. Each opening page carries only its own repertoire's figures and `leaving.all` in its payload (`studyForRepertoire`), not the whole study. `[slug].vue` loads the study and provides it, as the blog page does.
- Rejected: rendering the section from the page template with the sentences in front matter. Front matter cannot hold `:study-value`, so numbers would be typed by hand and drift from the file.
- Rejected: sentences generated from templates ("X% of games…"). They would read the same on 60 pages, and Google discounts that kind of mass-produced text. Written sentences can say what is notable about each opening.

### D5. One chart: share by band
`repertoireChart(study, key, labels)` in `studyCharts.ts` draws 8 vertical bars, one per band, on the shared 400-unit frame and theme, with value labels above the bars. A thin band has no bar and a "—" label. The alt text is passed by the block from i18n with the lowest and highest share filled in. The side's score and the exit move stay in the table: they vary by a few points, and a second chart would add page weight for little.
- Rejected: reusing `openingsChart`. Its dumbbell compares families inside a band, not one opening across bands.

### D6. Checks
- `check:content`: for each of the 60 opening files, `scripts/opening-figures.mjs` (with tests) checks:
  - there is one `::opening-figures` block, after the last `::opening-chapter`;
  - its text has 2 to 3 sentences and 40 to 100 words, with each `:study-value` counted as one word;
  - every `of=` path starts with `repertoires.<this page's key>.` or names a study figure that exists in the aggregates file.
- `check:seo`, on the built opening pages:
  - `<section data-opening-figures>` has a table with 8 body rows, an `<svg>` and a link ending in `/repertoires.csv`;
  - it has a link to the study article in the same language;
  - it sits after the last chapter section and before `#questions-title`.
- A missing path already fails the build through `:study-value`.

### D7. Run and commit
The maintainer's machine runs `npm run study:opening-depth -- 2026-11`, streaming from `database.lichess.org` as the first edition did. It is started in the background and takes several hours. Then `npm run study:csv -- 2026-11` regenerates the CSV files: the four existing files must come out byte-identical, and `repertoires.csv` is new. The sentences are written only after the run, from the real figures.

## Risks / Trade-offs

- [A narrow position is thin in low bands (Najdorf under 1200: maybe fewer than 2,000 sampled games)] → the rows read "too few games" and the sentences speak of the bands that have data. The 2,000-game rule stays, as for the rest of the study.
- [The rebuilt file differs from the committed one for the published figures (lichess republished the month, or a code change slipped in)] → the comparison script of D2 fails, nothing is committed, and the cause is found before going further.
- [The run fails midway after hours] → the script writes nothing until the end, so it can be rerun as is.
- [The `english` and `e4_others` figures describe a first move, not the repertoire's lines] → the page names the position and the sentences frame it ("1.e4 games…"), per D1.
- [Adding a study and a chart to 60 pages adds weight] → the SVG is static markup, no script. The aggregates file is the same lazy chunk the study article already loads, and `check:budget` measures every opening page. If the chunk pushes a page over its budget, the page passes the study's `repertoires` entry for its own opening through the payload instead of importing the whole file.

## Migration Plan

Merging deploys it. To roll back, revert the commit: the earlier aggregates and pages come back as they were.
