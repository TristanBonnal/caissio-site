# Design

## Context

- The site is prerendered; interactive parts hydrate lazily and the home page keeps its JavaScript to 180 KB gzipped (`check:budget`).
- `seo-foundations` brings translated paths and the author identity. `add-opening-pages` brings the 12 opening pages, `app/data/starters.json` and the Play Store link builder's `utm_content`.
- The app repo ships `assets/openings/openings.tsv` (3,868 named positions keyed by position, built from lichess-org/chess-openings, CC0) and `assets/openings/starter_names.tsv` (the 132 names its ready-made variations reach, translated into four languages).
- `chess.js` is a dev dependency (diagrams, content checks). Caïssio's piece set may be shown on the site (legal notice).
- Audience measurement sends the page URL to the site's own Matomo (`app/utils/measurement.ts`).
- The guide on improving at chess gives a typical week of about 4 hours: tactics then opening review on four weekdays, one endgame position, a game and its analysis on Saturday and Sunday. It says to halve everything with the same proportions when time is short, and to add long games, not opening lines, when there is more.

## Goals / Non-Goals

**Goals:**
- Every rule (quiz, plan, Elo, finder input) is a pure module tested with `node --test`; components only display.
- Nothing a visitor types leaves the browser.

**Non-Goals:**
- Saving results between visits, accounts, or tools that call lichess or chess.com.

## Decisions

### D1. Pages and slugs
The tools page and the tool pages use translated paths (seo-foundations D1). Proposed slugs:

| Tool | fr | en | es | pt-br |
|---|---|---|---|---|
| Quiz | quelle-ouverture-jouer | which-chess-opening-to-play | que-apertura-jugar | qual-abertura-jogar |
| Finder | nom-d-une-ouverture | opening-name-finder | nombre-de-una-apertura | nome-da-abertura |
| Plan | plan-d-entrainement | chess-training-plan | plan-de-entrenamiento | plano-de-treino |
| Elo | calcul-elo | elo-calculator | calculadora-elo | calculadora-elo |

Each tool page is a Vue page with its text in `content/tools/<locale>/<tool>.md` (explanation and questions), and the tool as a client-only component hydrated when visible.
- Rejected: one page holding all four tools — one URL cannot answer four searches.
- Rejected: the tools as blog articles — the blog layout puts the tool under a long article, and articles do not carry `WebApplication` data.

### D2. Quiz rules as a table the maintainer checks
Answers map to repertoires through an ordered rule table in the quiz module. The first matching rule wins, and every answer combination reaches a result (a test enumerates all 4^7 combinations at most). Proposed principles, to be checked by the maintainer (task 1.1):
- **White:**
  - 1.d4 with little theory, quiet positions, or blitz and bullet: London System. 1.d4 otherwise: Queen's Gambit.
  - 1.e4 with under 3 hours of theory: Italian Game. 1.e4 with more time and a taste for long manoeuvring games: Ruy Lopez. Both come with "1.e4: Alapin and Advance".
  - "Not sure": Italian Game below 1600, London System above. A liking for 1.c4 or 1.Nf3: English Opening.
- **Against 1.e4:**
  - sharp with 3 or more hours of theory: Sicilian Najdorf;
  - sharp with less time: Open Games (1...e5);
  - solid with little theory: Caro-Kann;
  - solid with a taste for counterattacking a pawn chain: French Defense.
- **Against 1.d4:** solid with little theory: Slav Defense; classical play wanted: Queen's Gambit Declined.

Each recommendation gets one or two reasons written per language, tied to the answers that chose it.
- Rejected: scores summed per opening — opaque, and harder for a strong player to review.
- Rejected: recommending openings outside the 12 — they would lead nowhere on the site or in the app.

### D3. Finder data and input
A build script turns the app repo's `openings.tsv` and `starter_names.tsv`, with `app/data/starters.json`, into `public/tools/openings.json`:
- position → ECO and English name;
- name → names in the four languages, for the 132 translated ones;
- position → repertoire key, for every position on a ready-made repertoire's lines.

The finder loads this file and `chess.js` with a dynamic import on first input. The answer is the last position along the line that has a name, which also handles transpositions.

Input is read in this order:
1. a FEN (six fields);
2. a PGN (tags or comments present);
3. moves, read first with the page language's piece letters and, if that fails, with English letters. In Spanish "R" means king and "T" rook, so the page language comes first.

The error names the first move that is illegal under both readings.
- Rejected: shipping `openings.tsv` in the page — about 430 KB on every visit.
- Rejected: asking lichess's API — a third-party request from the browser.

### D4. Training plan from the guide's table
The plan module starts from the guide's week as data: day, activity, minutes.
- **Less time:** every slot is scaled by the ratio of hours, rounded to 5 minutes, with at least 10 minutes for tactics. Endgame and analysis slots are kept before opening review when rounding drops one.
- **Fewer days:** activities of dropped weekdays move to the remaining weekdays, and weekend game days are kept first.
- **More time:** above the guide's week, the extra goes to added games with analysis (60-minute blocks) on the longest days, and opening minutes stay as in the 4-hour week.

Tests pin the guide's week (4 hours on 7 days), 2 hours on 7 days, 3 hours on 5 days and 8 hours on 7 days.
- Rejected: rules by rating band — the guide gives none, and the tool would contradict the article it extends.

### D5. Elo by the FIDE regulations' tables
- The calculator uses the FIDE Rating Regulations in force when it is built:
  - the table converting a rating difference to an expected score;
  - the rule capping a difference at 400 points;
  - the K factors 40, 20 and 10 with their conditions;
  - the table converting a percentage score to a rating difference, for the performance.
- The page names the regulations' edition and date.
- Tests use the regulations' own worked examples, and the equal-rating cases of the spec.
- Rejected: the logistic formula — close but not FIDE's numbers, and a rating officer would see the gap.

### D6. Nothing leaves the browser
- State lives in the component and in the URL query, updated with `history.replaceState` so sharing works without a button. Nothing goes to cookies or storage.
- The measurement module sends tool pages' URLs without their query, with a test.
- The canonical of every tool page is its path without query, so shared results do not become pages of their own.
- Rejected: results stored in local storage for a returning visitor — the URL already keeps them, and the tools then stay clear of anything a cookie banner would have to cover.

### D7. Several repertoires in one referrer
The Play Store link builder takes a list of repertoire keys for `utm_content`, joined by commas: the quiz sends its two to four recommendations; an opening page sends one. The app change `open-starter-from-site` reads this list.
- Rejected: one badge per recommended repertoire — four badges on one result.

### D8. Structured data
`WebApplication` per tool (free offer, educational category, `browserRequirements` naming JavaScript), plus `BreadcrumbList` and `Question` items. The tools page is a `CollectionPage` with an `ItemList`.
- Rejected: `SoftwareApplication` — the same type as the Android app's, which blurs the site's main entity.
- Rejected: `Quiz` — Google reserves it for practice questions with right answers, not a recommendation.

## Risks / Trade-offs

- [A strong player disagrees with a recommendation] → the rule table is reviewed by the maintainer (lichess > 2000) before any text is written; each result says why, so the reasoning can be questioned.
- [FIDE changes its regulations] → the page names its edition; a yearly check is listed in `README.md`.
- [Piece-letter ambiguity between languages] → page language first, then English; tested with Spanish and Portuguese inputs.
- [Tool pages with little text are seen as thin] → each carries 300 to 600 words on its method and questions written per language.
- [The quiz result's referrer carries keys the installed app version does not know] → the app ignores unknown keys (app change).

## Migration Plan

Additive. Publish the tools page with the four tools at once, so the page never lists a tool that does not exist. Rollback: revert; nothing persists in visitors' browsers.

## Review outcome (task 1.1, 2026-12-06)

Reviewed with the maintainer:
- **D1:** the slugs and the tools page paths are kept as proposed.
- **D1, in the build:** the four tools share one page, `app/pages/tools/[tool].vue`, with the slugs in `app/utils/tools.ts`; an unknown slug is a 404. Four route records instead of sixteen keep the router that every page loads small: the home page stays under its 180 KB budget (179.6 KB, against 178.3 KB on `main`).
- **D5:** the FIDE Rating Regulations effective 1 March 2024, as amended effective 1 October 2025 (a difference over 400 points counts as 400 only for players rated below 2650); K = 40 for a new player until 30 games and for a player under 18 rated below 2300, K = 20 below 2400, K = 10 once 2400 is reached. The exact text is checked in the FIDE handbook when the tests are written.
- **D2:** the final rule table. Every recommendation is one of the 12 repertoire keys of `app/data/starters.json`.

Questions and answers:

| # | Question | Answers |
|---|---|---|
| 1 | First move liked with White | 1.e4 · 1.d4 · 1.c4 or 1.Nf3 · not sure |
| 2 | Positions | sharp · quiet · no preference |
| 3 | Time for theory per week | under 1 hour · 1 to 3 hours · 3 hours or more |
| 4 | Rating | under 1200 · 1200 to 1599 · 1600 to 1999 · 2000 or more |
| 5 | Time control | bullet or blitz · rapid · classical |
| 6 | Answer wanted to 1.e4 | imbalance · solid · attack the pawn chain · open classical play |
| 7 | Answer wanted to 1.d4 | solid with little theory · classical · no preference |

Rules, the first match wins:

| Side | Rule | Key |
|---|---|---|
| White | 1.d4, and under 1 hour of theory, quiet positions, or bullet or blitz | `london` |
| White | 1.d4 otherwise | `queens_gambit` |
| White | 1.e4, 3 hours or more of theory, positions not sharp | `ruy_lopez` |
| White | 1.e4 otherwise | `italian` |
| White | 1.c4 or 1.Nf3 | `english` |
| White | not sure, rated under 1600 | `italian` |
| White | not sure, rated 1600 or more | `london` |
| White | the White key is `italian` or `ruy_lopez` (1...e5 only) | adds `e4_others` |
| Against 1.e4 | imbalance, 3 hours or more of theory | `sicilian` |
| Against 1.e4 | imbalance otherwise | `open_games` |
| Against 1.e4 | solid | `caro_kann` |
| Against 1.e4 | attack the pawn chain | `french` |
| Against 1.e4 | open classical play | `open_games` |
| Against 1.d4 | solid with little theory | `slav` |
| Against 1.d4 | classical | `queens_gambit_declined` |
| Against 1.d4 | no preference, under 1 hour of theory | `slav` |
| Against 1.d4 | no preference otherwise | `queens_gambit_declined` |
