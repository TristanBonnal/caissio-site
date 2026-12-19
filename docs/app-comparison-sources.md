# App comparison: facts and sources

The facts behind the comparison article (`translationKey: "app-comparison"`, change `add-app-comparison`), checked on **2026-12-08**, re-checked and extended with the Endgames and Own games rows on **2026-12-18**. The five articles' tables are written from this note and must match it. To re-check: open each source URL, update the value and the date here, then update the five tables and their articles' `updated` date. The content check warns 180 days after that date.

Rules: a fact about another app comes only from its publisher's own site, help pages or store listing. When a publisher says nothing on a row, the cell reads "not stated" ("non précisé", "no indicado", "não informado", "nicht angegeben"). Prices are quoted as the publisher lists them, currency included; store prices vary by country.

## Caïssio

Source: the app repo (`E:\projects\caissio`, the source of truth for every Caïssio claim).

| Row | Value | App-repo source |
|---|---|---|
| Platforms | Android only | `README.md` ("Android app (Flutter)"); `docs/LAUNCH.md` (weakness: Android only, no web app) |
| Free | Daily review and learning (100 moves learnt and 100 reviewed a day), building and importing repertoires, explorer, lichess, chess.com and PGN imports, game analysis, offline Stockfish | `openspec/specs/pro-subscription/spec.md` (Free daily quota, Free core) |
| Paid plans | Caïssio Pro: €3.99 a month, €19.99 a year (7-day free trial), €49.99 lifetime, on Google Play (France prices; Play sets regional prices) | `docs/LAUNCH.md` §5 (Prices); `openspec/specs/pro-subscription/spec.md` (Plans and prices, Free trial) |
| Review scheduling | FSRS-6 | `README.md` ("FSRS-6 spaced repetition"); `openspec/specs/srs-scheduling/spec.md` |
| What is trained | Whole variations: due moves grouped into whole variations by greedy set cover, replayed from the key move | `openspec/specs/training-sessions/spec.md`; `README.md` (Training) |
| Own repertoire or courses | Own repertoires, plus twelve ready-made repertoires and two trap repertoires | `README.md` (Repertoires); `docs/store-listing.md`; `openspec/specs/repertoires/spec.md` |
| PGN import | Yes, PGN and lichess study import, export | `README.md` (Repertoires) |
| Offline | Yes, offline-first, Stockfish offline | `README.md` ("Offline-first"); `docs/store-listing.md` (offline Stockfish) |
| Account | None | `docs/store-listing.md` ("No account, no ads, no trackers") |
| Interface languages | French, English, Spanish, Portuguese (Brazil) | `README.md`; `lib/core/l10n/app_*.arb` (en, es, fr, pt) |
| Endgames | 64 classic endings in 9 themes, played against the best defence, each move judged by the lichess tablebase or Stockfish, reviewed with FSRS-6; 4 free (Basic endgames), 60 with Pro | `openspec/specs/endgame-training/spec.md` (Shipped motifs, Judged by the tablebase, Endgame intervals); `openspec/specs/pro-subscription/spec.md` (Free core, Pro endgames) |
| Own games | lichess and chess.com games synced; analysing a game (blind pass, then Stockfish) free; moves forgotten in games, prep gaps and the errors summary with Pro | `openspec/specs/game-analysis/spec.md`; `openspec/specs/pro-subscription/spec.md` (Free core, Pro stats and games previews, Pro analyses summary) |

## Chessable

| Row | Value | Source |
|---|---|---|
| Platforms | Web, iOS, Android | https://www.chessable.com/ ("With the Chessable app … even when you're offline"); https://apps.apple.com/us/app/chessable/id1523279049 |
| Free | Free account; dozens of free courses; MoveTrainer free | https://www.chessable.com/ ("dozens of completely free courses"); https://support.chessable.com/en/articles/9016006-are-chessable-accounts-really-free ("all our essential features, including MoveTrainer®, are free to use") |
| Paid plans | PRO: USD 11.99 a month; USD 59.99 or 74.99 a year depending on region; 7-day free trial (App Store); courses sold separately | https://support.chessable.com/en/articles/13526534-how-much-is-the-pro-subscription; https://apps.apple.com/us/app/chessable/id1523279049 ("try Chessable PRO for 7 days free"); https://www.chessable.com/ ("most of our courses do cost money") |
| Review scheduling | Spaced repetition (MoveTrainer), each move on its own timer; algorithm not stated | https://www.chessable.com/; https://support.chessable.com/en/articles/9047490-review-whole-variation-vs-randomized ("every move you learn has its own timer") |
| What is trained | Single moves by default timer; "Review: Whole Variation" option replays whole variations | https://support.chessable.com/en/articles/9047490-review-whole-variation-vs-randomized |
| Own repertoire or courses | Courses (free and paid); private courses can be created | https://support.chessable.com/en/articles/9032310-how-can-i-publish-a-course |
| PGN import | Yes, for private courses (help pages of 2024-06-12 on PGN import errors and on exporting a private course as PGN) | https://support.chessable.com/en/articles/9047917-why-is-my-course-importing-with-errors; https://support.chessable.com/en/articles/9047959-can-i-export-my-course-as-pgn ("If it's a private course, yes!") |
| Offline | PRO only, in the mobile app | https://support.chessable.com/en/articles/9028413-can-you-study-the-courses-offline |
| Account | Yes (free sign-up) | https://support.chessable.com/en/articles/9016006-are-chessable-accounts-really-free; https://www.chessable.com/ ("Sign up now to browse all our courses") |
| Interface languages | English (site footer also offers Español and Deutsch) | https://www.chessable.com/ (footer); App Store listing ("Languages: English") |
| Endgames | Endgame courses reviewed with MoveTrainer (e.g. 100 Endgames You Must Know, Silman's and Dvoretsky's courses); most courses paid | https://www.chessable.com/; https://apps.apple.com/us/app/chessable/id1523279049 |
| Own games | Not stated | (no own page found) |

## Chessbook

| Row | Value | Source |
|---|---|---|
| Platforms | Web, iOS, Android | https://chessbook.com/pricing ("Sync across Web, iOS, and Android") |
| Free | Starter: up to 200 moves, 47+ ready-made repertoires, FSRS reviews, game import, PGN import and export | https://chessbook.com/pricing. Note: the US App Store listing says "Free users can add 400 moves"; the pricing page (200) is used. |
| Paid plans | Pro: USD 8 a month or USD 80 a year on the web; App Store US: USD 7.99 a month, 79.99 a year; no lifetime plan listed | https://chessbook.com/pricing; https://apps.apple.com/us/app/chessbook/id6466343415 |
| Review scheduling | FSRS | https://wiki.chessbook.com/spaced-repetition ("Chessbook uses FSRS") |
| What is trained | Single moves, each with its own review history | https://wiki.chessbook.com/spaced-repetition ("Each move in your repertoire has its own review history") |
| Own repertoire or courses | Own repertoire, plus free ready-made repertoires | https://wiki.chessbook.com/getting-started; https://chessbook.com/pricing |
| PGN import | Yes, plus lichess studies and lichess / chess.com games | https://chessbook.com/pricing; https://chessbook.com/ (FAQ) |
| Offline | Not stated | (no own page found) |
| Account | Not needed to try (no sign-up for the first 200 moves); needed for sync and Pro | https://chessbook.com/pricing ("Do I need an account or credit card to try Chessbook?" "No.") |
| Interface languages | English | App Store US listing ("Languages: English"); chessbook.com in English |
| Endgames | Not stated | (no own page found) |
| Own games | Linked lichess or chess.com account: feedback on the move where a game left the repertoire; game import on the free Starter plan | https://chessbook.com/ ("get instant feedback when you play the wrong move"); https://chessbook.com/pricing |

## Listudy

| Row | Value | Source |
|---|---|---|
| Platforms | Web | https://listudy.org/en; https://github.com/ArneVogel/listudy (no app mentioned) |
| Free | Free and open source; no paid tier listed | https://listudy.org/en ("Free & Open Source") |
| Paid plans | None listed | https://listudy.org/en |
| Review scheduling | Leitner system (each move a card) | https://listudy.org/en/blog/spaced-repetition-for-chess ("This technique is known as the Leitner system") |
| What is trained | Single moves, as cards, playing against the repertoire | https://listudy.org/en/blog/spaced-repetition-for-chess ("each move is internally considered like a 'card'") |
| Own repertoire or courses | Public studies to explore, or upload your own repertoire | https://listudy.org/en/blog/spaced-repetition-for-chess; https://listudy.org/en/studies/search |
| PGN import | Yes, PGN upload or lichess import (blog post of 2020) | https://listudy.org/en/blog/anki-chess ("you can upload PGN files or import them from Lichess") |
| Offline | Not stated | (no own page found) |
| Account | Needed to upload a repertoire; for training public studies, not stated | https://listudy.org/en/blog/memorizing-chess-openings ("register and then upload it"); https://listudy.org/en/studies/new ("Register to get access to all features") |
| Interface languages | 10: English, German, Spanish, French, Hebrew, Italian, Dutch, Portuguese, Turkish, Vietnamese | https://listudy.org/en (language selector) |
| Endgames | 12 categories (checkmating, king and pawn, rook against pawns, queen against rook…), played against Stockfish | https://listudy.org/en/endgames ("Learn endgames by playing against stockfish.") |
| Own games | Not stated | (no own page found) |

## Chess Prep Pro

| Row | Value | Source |
|---|---|---|
| Platforms | iOS, Android | https://chesspreppro.com/ ("Free to start on iOS and Android"); https://apps.apple.com/us/app/chess-prep-pro-openings/id1606629475 |
| Free | No repertoire or move limit, with ads; whole-repertoire and single-variation training, PGN import and export, analysis board with Stockfish, opening book | https://chesspreppro.com/pricing/ ("no repertoire limit and no move limit in the free version"); App Store ("Contains: Advertising") |
| Paid plans | Premium (ad-free, Smart Train): App Store US USD 24.99 a year, USD 59.99 lifetime | https://apps.apple.com/us/app/chess-prep-pro-openings/id1606629475; https://chesspreppro.com/pricing/ |
| Review scheduling | Spaced repetition in Smart Train (Premium); algorithm not stated | https://chesspreppro.com/pricing/ ("Each position comes back just before you would have forgotten it") |
| What is trained | Lines, the opponent's replies randomised; Smart Train brings back positions | https://chesspreppro.com/ (FAQ: "Training therefore never jumps randomly between unrelated positions"); https://chesspreppro.com/pricing/ |
| Own repertoire or courses | Own repertoires (unlimited), plus downloadable ready-made repertoires | App Store listing; https://chesspreppro.com/ (FAQ) |
| PGN import | Yes, plus lichess studies | https://chesspreppro.com/; App Store listing |
| Offline | Mostly ("Most app features work offline") | https://chesspreppro.com/ (FAQ) |
| Account | Not needed for the core features; needed to download ready-made repertoires, back up or buy | https://chesspreppro.com/pricing/ ("No account needed for the core features.") |
| Interface languages | English and 23 more on the App Store (French, German, Spanish, Portuguese among them) | https://apps.apple.com/us/app/chess-prep-pro-openings/id1606629475 |
| Endgames | Not stated | (no own page found) |
| Own games | Not stated (Blind Spot Finder, Premium, checks the repertoire against a game database, not the user's games) | https://chesspreppro.com/pricing/ |

Not read on 2026-12-18 either: chessable.com/pro (rendered by JavaScript only). Not read: the Google Play listings of Chessable, Chessbook and Chess Prep Pro (the pages did not render for the fetcher); Chessable's PRO page (rendered by JavaScript only).
