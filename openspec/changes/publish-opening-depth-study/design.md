# Design

## Context

- The lichess open database publishes every rated game by month as zstd-compressed PGN (CC0). Each game's headers give `Event` (lichess's own speed category, for example "Rated Blitz game"), `WhiteElo`, `BlackElo`, `Result` and `TimeControl`. A month of standard games weighs tens of GB compressed.
- The app repo's `assets/openings/openings.tsv` names 3,868 positions (lichess chess-openings, CC0), keyed by position.
- Node 24 decompresses zstd natively, and `chess.js` is already a dev dependency, so no new runtime is needed.
- Blog articles follow the blog's rules, including the key points of `seo-foundations`. Diagrams are SVG files in `public/blog/`.

## Goals / Non-Goals

**Goals:**
- Definitions a reader can recompute; figures a reviewer can rebuild bit for bit.
- A single pass over the month, streamed, without storing the dump.

**Non-Goals:**
- Engine evaluations, per-opening deep dives, an interactive explorer.

## Decisions

### D1. One month, streamed, with a fixed sample
- **Source:** the latest complete month at run time, read straight from `database.lichess.org`. The file is in the pzstd format (each zstd frame announced by a skippable frame, which Node's zstd stream refuses), so the script strips those and decompresses frame by frame. Nothing is written to disk but the aggregates.
- **Games kept:**
  - rated blitz, rapid and classical, by the `Event` header (lichess's own categories);
  - both ratings present;
  - a normal result;
  - at least 10 moves.
- **Sample:** the kept games whose game id hashes (FNV-1a) to a multiple of k, with k fixed in the script (11), so the sample is the same on every run whatever the order the worker threads finish in. k is chosen to keep about 5 million games.
- Rejected: the lichess API — rate limits, and it answers per player or per position, not for a population.
- Rejected: several months — more compute for little gain in precision at these sample sizes; one month also keeps the yearly edition comparable.

### D2. "The book" as what strong players play
- **The book:** the positions reached at least 50 times in that month's games between two players rated 2200 or more, in any of the three speeds. It is collected over the whole month, not the sample, in the same pass.
- **Leaving the book:** a game leaves it at the first move whose resulting position is not in the book. The player who made that move "leaves first". Positions ignore move counters, so transpositions count.
- **Level:**
  - rating band = the average of both ratings, in bands of 200 from "under 1000" to "2200 and above";
  - "same level" = ratings at most 100 points apart.
- **Opening names:** each game gets the family name (the part before ":") of the last named position it reaches within its first 20 moves, from `openings.tsv`.
- Rejected: the named-opening list as "the book" — it names positions sparsely, so a game "leaves" it on normal theory moves.
- Rejected: a masters database as the book — not published under an open license as games.

### D3. Statistics stated plainly
- **Leaving the book:** the median and quartiles of the move where games leave it.
- **Scores:** the player who leaves first scores, at the same level, as a percentage with a 95 % Wilson interval.
- **Openings:** their share and White's score per band.
- **Thin cells:** under 2,000 games, a cell is not reported.
- **Causality:** the text says "players who leave first score...", never "leaving first makes you lose".
- Rejected: significance tests on every cell — misleading with millions of games, where everything is "significant"; intervals say more.

### D4. Tooling in the site repo
`scripts/study/` holds:
- a streaming PGN reader that parses headers and only the first 40 plies of a game;
- the book and statistics modules, pure and tested with `node --test` on small fixture PGNs;
- the command `npm run study:opening-depth -- <YYYY-MM>`, which writes `content/data/opening-depth-<YYYY-MM>.json`.

Positions are replayed with `chess.js` in worker threads, one per core. It runs on the maintainer's machine (16 cores), never in CI.
- Rejected: python-chess — a second runtime for one script.
- Rejected: running in GitHub Actions — hours of compute and tens of GB of transfer on every build for figures that change once a year.

### D5. Charts as build-time SVG
A renderer turns the aggregates into SVG charts in the site's palette, following the dataviz skill (read before the first chart). Each chart is inlined in the prerendered article as an SVG with `role="img"`, its title and an alt text stating its finding as accessible name, followed by a table of its numbers. Inline rather than an `<img>` file, so that its colours follow the site's theme toggle as well as the system setting (CSS variables and `light-dark()`); the renderer also draws fixed light or dark colours for image files. Figures in the prose come from the same aggregates through an inline `:study-value` block, checked by `check:content`. The three charts are:
- the move where games leave the book, by band, one line per speed;
- the score of the player who leaves first, by band, with intervals;
- the top openings per band.
- Rejected: a JavaScript chart library — weight on an article, and nothing to read without JavaScript.

### D6. A blog article, not a new section
The study is an article with `translationKey: "study-opening-depth"` and these slugs:
- `a-quel-coup-sort-on-de-la-theorie`;
- `when-do-chess-players-leave-opening-theory`;
- `cuando-se-sale-de-la-teoria-en-ajedrez`;
- `quando-se-sai-da-teoria-no-xadrez`.

Its front matter names the aggregates file, which the page uses to add the `Dataset` data and the CSV links.
- Rejected: a `/studies/` section — one study does not make a section; revisit at three.

### D7. Downloads and license
- **Files:** CSV files per table under `public/data/opening-depth/<YYYY-MM>/`, each starting with comment lines naming the CC BY 4.0 license, the credit "Source: lichess.org open database (CC0)", the month and the definitions' URL.
- **Editions:** previous editions' folders stay.
- Rejected: CC0 for the aggregates — attribution is what turns reuse into links.

### D8. Distribution by the maintainer
- **Lichess:** a short lichess blog post summarizing the findings with a link, within lichess's community rules.
- **Reddit:** an r/chess post of the main chart as original content, with the link in the post or a comment as the subreddit's rules allow.
- **Others:** French forums and clubs; a short e-mail to chess newsletters and writers who cover improvement.
- **Follow-up:** Matomo's referrers show which ones bring readers.
- Rejected: paid promotion — out of scope.

## Risks / Trade-offs

- [The book definition looks arbitrary] → stated with its threshold; the script takes the threshold as a parameter, and the methods give the result's sensitivity at 25 and 100.
- [A finding is read as advice ("leave theory later and you will win")] → correlation stated in the key points and under the chart; the text names likely confounders (time trouble, opponent preparation).
- [The run fails midway through tens of GB] → the pass can restart from the start of the month; aggregates are written only at the end, so a failed run leaves nothing half-written.
- [lichess changes its file format or category names] → the reader fails on an unknown header format with the line it stopped at; the month is named, so a rerun is always possible on the same file.
- [Reddit or lichess see the post as advertising] → the findings are the post; the app is not mentioned in it.

## Migration Plan

Additive: one article in four languages and its CSV files. Rollback: revert; the CSV files stay harmless if links to them exist elsewhere, since they are only removed with the article.

## Open Questions

- Task 1.1 (2026-12-06): the maintainer confirmed the three questions, the book (50 games between players rated 2200 or more), the 200-point bands, "same level" at 100 points and the 2,000-game threshold as written.
- The month used, fixed at run time as the latest complete month; it changes figures, not the plan.
