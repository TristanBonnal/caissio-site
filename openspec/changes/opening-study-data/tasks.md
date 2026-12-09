# Tasks

## 1. Repertoire figures in the pipeline (D1, D2, D3)

- [x] 1.1 Write failing `node --test` cases in `scripts/study/aggregate.test.mjs`. Cover:
  - a fixture game that reaches a repertoire position directly, and one that reaches it by transposition (1.c4 d5 2.d4 e6 for the Queen's Gambit Declined position): both count;
  - a game that never reaches it: does not count;
  - the side's score for a Black repertoire;
  - a band below the thin threshold: `tooFew`, no share;
  - `summarize()` with and without `repertoires`: identical on every other key.

  Verify `npm test` fails on them.
- [x] 1.2 Implement it:
  - in `summarize()`, the optional `repertoires` and the `repertoires` output of D3;
  - in `SampleStore.games()`, the hashes;
  - in `opening-depth.mjs`, the repertoire positions read from `app/data/starters.json`, hashed as the worker hashes positions.

  Verify `npm test` passes.
- [x] 1.3 Write failing cases in `scripts/study/csv.test.mjs` for `repertoires.csv`: header row, license and definition lines, one row per repertoire and band, and the note "too few games" on thin rows. Implement it in `scripts/study/csv.mjs` and add `repertoires` to `studyCsvNames`. Verify `npm test` passes.
- [x] 1.4 Write `scripts/study/compare-aggregates.mjs`, with a test: it exits non-zero when two aggregates files differ on any key other than `repertoires`, and names the first differing path. Verify `npm test` passes.

## 2. November 2026 rebuilt (D7)

- [x] 2.1 Run `npm run study:opening-depth -- 2026-11 --out <scratch file>` in the background, which streams the month from database.lichess.org for several hours. Run `compare-aggregates.mjs` between the scratch file and `content/data/opening-depth-2026-11.json`, then replace the committed file. Verify:
  - the comparison passes;
  - each of the 12 repertoires has 8 bands;
  - a second run on the fixture PGN gives an identical file.
- [x] 2.2 Run `npm run study:csv -- 2026-11`. Verify with `git diff --stat` that the four existing CSV files are unchanged and that `repertoires.csv` is new, with 96 data rows.

## 3. Figures section (D4, D5)

- [x] 3.1 Write failing tests in `scripts/study-charts.test.mjs` for `repertoireChart`:
  - 8 bars on a 400-unit frame;
  - no bar and a "—" label for a thin band;
  - title and description present, text escaped.

  Implement it in `app/utils/studyCharts.ts`. Verify `npm test` passes.
- [x] 3.2 Build the figures section:
  - the `::opening-figures` content block (heading, position line with `formatLine()`, slot, chart, table, source line), as in D4;
  - in `[slug].vue`, load and provide the study, found through the study article of the locale;
  - the i18n keys in the five locale files.

  Verify `npm run lint` and `npm run typecheck` pass. Check that `/en/openings/caro-kann-defense/` renders the section with a temporary block holding one sentence.

## 4. Checks (D6)

- [x] 4.1 Write failing `node --test` cases for `scripts/opening-figures.mjs`:
  - a valid block passes;
  - each of these fails and names the file: a missing block, a block before the last chapter, 1 or 4 sentences, 39 or 101 words, a path to another repertoire.

  Implement it and run it from `npm run check:content`. Verify `npm test` passes, and that `npm run check:content` fails while the 60 files have no block.
- [x] 4.2 Write failing cases in `scripts/check-seo.test.mjs` for the built section:
  - a complete section passes;
  - each of these fails and names the page and language: no section, 7 rows, no CSV link, no study link, the section after the questions.

  Implement it in `scripts/check-seo.mjs` for every opening page. Verify `npm test` passes.

## 5. Sentences (D4)

- [x] 5.1 Read the new figures of the 12 repertoires, and note for each what stands out: how its share changes with rating, its side's score against 50%, its exit move against the study's median for the same band. Do this before writing a word.
- [x] 5.2 Write the `::opening-figures` block of the 12 English and 12 French opening files. Each block has 2 to 3 sentences, 40 to 100 words, every number through `:study-value`, per `docs/voice.md`. For `english` and `e4_others`, frame the sentences on 1.c4 and 1.e4 games. Verify `npm run check:content` passes for these files.
- [x] 5.3 Write the blocks of the 12 Spanish, 12 Portuguese and 12 German files natively (not translated word for word), per `docs/voice.md`. Verify `npm run check:content` passes.

## 6. Integration

- [x] 6.1 Run lint, typecheck, `npm test` and `npm run build:release` (which runs `nuxt generate`, `check:budget` and `check:seo`); all must be green. Verify in the built HTML that `/en/blog/when-do-chess-players-leave-opening-theory/` lists `repertoires.csv` in its downloads and in its `Dataset` distributions, and that its existing figures are unchanged.
- [x] 6.2 Check in a browser at 375 px and 1440 px:
  - the Caro-Kann, Najdorf and London pages in English;
  - the Slav in Spanish, the Italian in French, the Queen's Gambit in Portuguese, the English Opening in German.

  On each, check the order chapters → figures → questions, no horizontal page scroll at 375 px, the "too few games" rows, and the methods and CSV links. Also check one page with JavaScript disabled.

## Workflow follow-up

- Open the PR against `main` with auto-merge, CI green.
- After deploy, submit an opening page and `repertoires.csv` through the Search Console URL inspection.
- Two weeks after deploy, compare the opening pages' impressions and positions in the Search Console with the two weeks before.
- Archive `opening-study-data` after merge.
