# Proposal

## Why

The 12 opening pages explain lines the way chess.com, lichess and Wikipedia already do, so nothing on them is Caïssio's own. The opening depth study (lichess, November 2026) is: no other site gives, rating band by rating band, how often an opening is reached, how its side scores and when players leave theory in it. The published aggregates only rank the 10 most played families per band, though, and count the exit from theory per band rather than per opening: 5 of the 12 pages (London, Slav, Najdorf, 1.e4 Alapin and Advance, Queen's Gambit) have no figure of their own. Lot 2 of the SEO analysis of 2026-12-09 starts here: per-opening figures make each page a source others can cite and a page Google has a reason to rank.

## What Changes

- A visitor of an opening page finds, after the chapters and before the common questions, a section on the opening in lichess games, by rating band from under 1000 to 2200 and above:
  - how many games in a hundred reach the opening's position, shown as a chart;
  - in a table, for each band: the games counted, that share, how the opening's side scores (White for a White repertoire, Black for a Black one), and the move where half the games have left theory;
  - two or three sentences written for that opening in each language, telling what the figures show, for example that the Caro-Kann gets more popular with rating or that Najdorf players stay in theory longer;
  - the source and the month, a link to the study's methods and a link to the CSV file.
- The section names the position it counts, for example "games that reached 1.e4 c6", and includes games that get there by another move order. A band with fewer than 2,000 games in the sample reads "too few games", as in the study.
- The section is in the five languages and readable without JavaScript. Its chart is drawn at build time and loads no library.
- The study's script rebuilds the November 2026 aggregates and also counts each of the app's 12 repertoires. All the study's current figures stay identical, and a new CSV file `repertoires.csv` sits beside the others under `/data/opening-depth/2026-11/`.
- The release build fails when an opening page loses its figures section or its own sentences, or when a sentence quotes a number that is not in the aggregates file.

Out of scope:
- Pages per variation and new opening families (the rest of lot 2), and the rating converter (lot 3).
- Charts or tables of the figures inside the study article itself; it only gains the new CSV in its downloads and `Dataset`.
- A newer month: the figures stay on November 2026 until the study's yearly edition.
- Per-chapter figures (one per line of the repertoire): one position per page.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `data-studies`: the opening depth study's aggregates gain per-repertoire figures by rating band (share, side's score, median exit from theory), published as a CSV file and rebuilt reproducibly with the rest.
- `opening-pages`: each opening page gains a figures section between the chapters and the common questions, with its own sentences, chart, table and source; the page structure order changes, and the release build checks the section.

## Impact

- Study pipeline: `scripts/study/aggregate.mjs` (per-repertoire summary from the sampled games), `scripts/study/opening-depth.mjs` (repertoire positions from `app/data/starters.json`), `scripts/study/csv.mjs`, and their tests; one new run of `npm run study:opening-depth -- 2026-11` (tens of GB read from database.lichess.org, several hours on the maintainer's machine); `content/data/opening-depth-2026-11.json` and `public/data/opening-depth/2026-11/repertoires.csv`.
- Site: `app/pages/openings/[slug].vue` (provides the study), a new content block for the figures section, `app/utils/studyCharts.ts` (one chart), `app/composables/useStudy.ts` (CSV list), `i18n/locales/*.json` (labels).
- Content: the 60 opening Markdown files (12 openings × 5 languages) gain the figures block with their sentences.
- Checks: `scripts/check-content.mjs` and `scripts/check-seo.mjs` with their tests; the JavaScript budget of `check:budget` stays as it is.
- No server or deploy change.
