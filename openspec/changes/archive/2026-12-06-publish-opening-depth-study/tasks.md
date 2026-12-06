# Tasks

Apply after `seo-foundations`: the study uses its key points, author identity and IndexNow.

## 1. Decisions with the maintainer

- [x] 1.1 Review with the maintainer the three questions, the definitions (D2), the rating bands and the 2,000-game threshold; record the outcome in design.md; verify each definition can be computed from a game's headers and moves alone (2026-12-06: the three questions, the definitions of D2, the 200-point bands, "same level" at 100 points and the 2,000-game threshold confirmed unchanged; each is computed from headers and moves alone)

## 2. Pipeline

- [x] 2.1 Write the reader tests first on fixture PGN (headers, the first 40 plies, comments and clocks skipped, a malformed game reported with its line); see them fail, implement the streaming reader; verify the tests pass
- [x] 2.2 Write the book and statistics tests first: book threshold, leaving move and side, transposition back into the book, same-level filter, Wilson interval, median and quartiles, thin cells, deterministic sample; see them fail, implement; verify the tests pass
- [x] 2.3 Write the command `npm run study:opening-depth -- <YYYY-MM>` (zstd stream, worker threads, aggregates written at the end) and document it in `README.md`; verify a run on a small month file from the lichess archive finishes and a second run produces the same file

## 3. Run

- [x] 3.1 Run the study on the latest complete month; commit `content/data/opening-depth-<YYYY-MM>.json`; verify the number of games, the cells marked "too few games", and the sensitivity of the main finding to a book threshold of 25 and 100 (2026-12-06: 2026-11, 95,146,393 games read, 0 malformed, 57,658,194 kept, 5,245,218 sampled (one in 11), book from 1,575,269 games, 45,859 positions at 50; too few games only in classical under 1000 and 2000+ (and the leaver score of classical 2000-2199); at 25 and 100 the median leaving move moves by at most one move and the leaver score by at most 0.3 point; run took 58 min and 7.6 GB; the double run was checked on 2013-01, not repeated on the full month)

## 4. Charts and files

- [x] 4.1 Read the dataviz skill, then write the chart renderer (D5) with a test that the same aggregates give the same SVG; verify the three charts render in the light and dark themes and stay readable at 375 px (2026-12-06: dataviz skill read; series colours validated by its validator against both canvases; the three charts checked in Chromium at 375 and 1440 px, light and dark, JavaScript on and off; equal medians of two speeds drawn side by side, the openings chart limited to families with a share in both bands)
- [x] 4.2 Write the CSV export with its license header lines (D7) under `public/data/opening-depth/<YYYY-MM>/`; verify each file opens in a spreadsheet with its header lines and columns (2026-12-06: four files under public/data/opening-depth/2026-11/, each parsed by a CSV reader with consistent columns after its four header lines)

## 5. Article

- [x] 5.1 Make the article page add the `Dataset` data and the CSV links when the front matter names an aggregates file; verify the English study's JSON-LD holds the `Dataset` and the Schema.org validator reports no error (2026-12-06: deployed with PR #32; validator.schema.org on the live English study: 0 errors, 0 warnings, Dataset and DataDownload detected)
- [x] 5.2 Write the French study (key points, findings, charts with alt texts and tables, methods and limits, correlation stated, links to the guides and the opening pages); have the maintainer review it; verify `check:content` passes and every number matches the aggregates file (2026-12-06: French study reviewed and approved by the maintainer; every figure in the text is a :study-value read from the aggregates, the key point numbers are checked against them by check:content)
- [x] 5.3 Write the English, Spanish and Portuguese studies natively from the reviewed French; verify the same checks in each language (2026-12-06: written natively in English, Spanish and Portuguese from the reviewed French; check:content passes in each, with every figure a :study-value and the key point numbers found in the aggregates)

## 6. Distribution

- [ ] 6.1 Maintainer: publish the lichess blog post and the r/chess post (D8) after reading each place's rules, then the forum, club and newsletter messages; note the dates in the task; verify in Matomo, a week later, the referrers that brought readers (left open at archiving on 2026-12-06, the maintainer's to do)

## 7. Integration checks

- [x] 7.1 Lint, typecheck, `npm test`, `check:content`, `nuxt generate`, `check:budget` and `check:seo` green; the study checked in the four languages in a browser at 375 px and 1440 px, with JavaScript on and off: charts and tables shown, CSV links working, no console error, no horizontal overflow (2026-12-06: lint, typecheck, 244 tests, check:content, nuxt generate, check:budget and check:seo (116 pages) green; the four studies in Chromium at 375 and 1440 px, light and dark, JavaScript on and off, and the English one in Firefox: three charts and three tables, CSV served as text/csv, no console error; with JavaScript off at 375 px the header download button overflows by 8 to 46 px depending on the language, as on every existing article, not caused by this change)

## Workflow follow-up

- Archive the change before the feature commit, so specs and code land together.
- Each year, rerun the study on a newer month for its new edition (data-studies spec).
