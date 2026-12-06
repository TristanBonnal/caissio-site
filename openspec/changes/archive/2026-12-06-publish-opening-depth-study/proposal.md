# Proposal

## Why

Original figures are what other sites, forums, newsletters and AI assistants quote and link to. Advice about openings is everywhere; numbers on how players of each level really use opening theory are rare.

The lichess game database is public (CC0) and large enough to answer questions every improving player asks: how long players at my level stay in theory, whether the player who leaves theory first scores worse, which openings are played and won at each level. A study answering them with clear methods gives the site links and citations no ordinary article gets, and it speaks directly to what Caïssio trains.

## What Changes

- Readers find a study in the blog, in four languages: "When do players leave opening theory? Depth and results by rating" (French: « À quel coup sort-on de la théorie ? »). It shows:
  - at which move games leave the theory strong players play, by rating band and time control;
  - how the player who leaves it first scores, against an opponent of the same level;
  - the openings most played at each level, with their results.
- Each chart is an image the reader sees without JavaScript, followed by its numbers in a table. A methods section says where the data comes from, which month, how many games, every definition and the study's limits, and says that the figures show correlations, not causes.
- Readers can download the aggregated figures as CSV files under CC BY 4.0, with credit to the lichess database. The study carries `Dataset` structured data, so it can appear in dataset search engines.
- The study publishes only aggregates: no username, game, or figure drawn from fewer than 2,000 games.
- A script in the repository rebuilds every figure from the named month of the lichess database, so anyone can check them. The study is renewed yearly at the same URL.
- The maintainer shares the study where players discuss improvement (lichess blog, r/chess, French chess forums and clubs, chess newsletters), following each place's rules.

Out of scope:
- engine evaluations of positions or moves;
- data from Caïssio's users (the app sends none);
- studies on other subjects;
- an interactive explorer of the data;
- paid promotion.

## Capabilities

### New Capabilities
- `data-studies`: studies built from public game data and published in the blog: methods, reproducibility, aggregation and privacy rules, downloadable figures, structured data and yearly renewal.

### Modified Capabilities
None. The study is an article and follows the blog's existing rules (four languages, key points, sources, author).

## Impact

- Depends on `seo-foundations` (key points, author identity, IndexNow).
- New: `scripts/study/` (streaming reader for the lichess monthly file, book and statistics modules with `node --test` tests), the committed aggregates file, a chart renderer producing SVG from the aggregates, the CSV files under `public/data/`, the study article in four languages.
- Compute: one pass over one month of lichess standard games, streamed (tens of GB compressed), on the maintainer's machine; nothing runs in CI.
- Changed: `README.md` (how to rebuild the study).
