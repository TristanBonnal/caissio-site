# Notes

## Message map (D3)

Fixed in English before any language is written. Each language starts from this map, never from another language's sentence. "Facts" must match the app repo (`README.md`, `docs/store-listing.md`, `openspec/specs/pro-subscription/spec.md`); "Keyword" is what the seo spec needs in that section; "Situation" is the game moment the section is built on.

| Section (keys) | Take-away | Facts | Keyword | Situation |
|---|---|---|---|---|
| Meta, home (`meta.homeTitle`, `meta.homeDescription`) | An opening trainer that keeps your prep from slipping | FSRS spaced repetition, whole variations, offline Stockfish, PGN and lichess import, free on Android | chess openings, opening repertoire, spaced repetition, FSRS | blanking on your prep |
| Hero (`hero.*`) | You will remember your prep in the game | whole variations replayed right before they would be forgotten, FSRS; free, no account, no ads, offline | chess openings, spaced repetition, FSRS | the opponent walks into your line and the 9th move is gone |
| Trust strip (`trust.*`) | Numbers you can check | FSRS-6 tested on hundreds of millions of reviews, 12 ready-made repertoires, Stockfish offline, 4 languages, 0 account, ad or tracker | FSRS, Stockfish | none (figures) |
| Features intro (`features.title`, `features.subtitle`) | From import to the board | import, learn, review | none | playing book moves without burning the clock |
| Training (`features.items.training`) | Each day, exactly the moves about to slip | FSRS-6 picks due moves, grouped into the fewest variations; whole lines from the key move; visual, sound, haptic feedback | FSRS | replaying the whole line as against an opponent, not isolated positions |
| Learning (`features.items.learning`) | A new line sticks: shown, then played from memory | demo then unaided replay; noted alternatives accepted with a soft fail; notes, arrows, glyphs; key move | none | 3.Nc3 noted as an alternative to 3.Nd2; not reciting 1.e4 e5 2.Nf3 |
| Repertoire (`features.items.repertoire`) | Your prep as you already keep it | build or import (PGN paste, file, lichess study), update from the source study, export; chapters, notes, arrows; memory rate per repertoire | opening repertoire, PGN, lichess | editing your lichess study after a tournament |
| Starters (`features.items.starters`) | Start without a repertoire | 12 ready-made repertoires named in your language; first session in two minutes | none | picking a classic opening |
| Explorer (`features.items.explorer`) | All your theory in one tree | global tree, transpositions merged; lichess explorer, masters, own games; offline Stockfish gauge and lines; audit (Pro); play on against Stockfish (Pro) | Stockfish, lichess | Queen's Gambit and English meeting by transposition |
| Games (`features.items.games`) | See where your prep broke down | lichess and chess.com sync; where you left your prep; blind analysis then engine; forgotten moves (Pro); mistakes by theme (Pro) | lichess, Stockfish | last night's blitz, out of the prep on move 8; hanging piece, fork, rook endgame |
| Stats (`features.items.stats`) | Your memory measured, not guessed | real retention, FSRS fitted to you; games against the repertoire (Pro); preparation lines at your level (Pro) | FSRS | how much of your Najdorf really sticks |
| Themes (`features.items.themes`) | A cosy app you open every day | 16 themes (4 free), all boards and piece sets, daily reminder, widget | none | the evening session, the one with your coffee |
| Private (`features.items.private`) | Your data stays on your phone | no account, ads or trackers; works offline; lichess and chess.com only when used; backup file | none | reviewing your Caro-Kann on the train with no signal |
| Pricing (`pricing.title`, `pricing.subtitle`) | Daily training stays free | 100 moves learnt and 100 reviewed a day free; Pro lifts limits, opens hard moves, match preparation, mistakes summary; prices unchanged | none | none (plain) |
| FAQ (`faq.*`) | Plain answers | same facts as before, unchanged numbers and prices; not affiliated mention | lichess, PGN, Stockfish | none (plain) |
| Final CTA (`final.*`) | Next time, you will know the follow-up | ready-made or imported repertoire, first session in two minutes | none | the opponent plays your line again |
| Blog (`blog.intro`, `blog.cta*`, `meta.blog*`) | Articles from one player to another | spaced repetition, memorising openings, building a repertoire; FSRS, whole variations, free on Android | chess openings | finding your lines again over the board |
| 404 (`notFound.*`) | A wrong address, said lightly | old link or mistyped address | none | illegal move |
| What's new (`whatsNew.*`, `meta.whatsNew*`), banners, nav, sticky bar, measurement | Unchanged: functional labels already short and plain | | | |

## Claims checked (2.6)

Against the app repo on 2026-12-04 (`README.md`, `docs/store-listing.md`, `openspec/specs/pro-subscription/spec.md`):

- Numbers unchanged and identical in the four languages (script comparing the numbers of every key across locales): FSRS-6, 12 repertoires, 4 languages, 0 account/ad/tracker, 100 moves learnt and 100 reviewed a day, 4 and 16 themes, prices, 7-day trial. The move numbers of the situations (9th move, move 8, 3.Nc3/3.Nd2, 1.e4 e5 2.Nf3) are the same in each language.
- Dropped: "the most accurate spaced repetition algorithm to date" (trust strip), which the app repo does not state; replaced by "tested on hundreds of millions of reviews", from the store listing.
- Kept to what the app does: study updates are started by the user ("update from the source study"), not automatic; feedback stays "visual, sound and haptic", without "on every move".
- Store-backed additions: mistakes by theme with examples (hanging piece, fork, rook endgame; "ataque doble" and "peça pendurada, garfo" as in the Spanish and Portuguese listings); the Pro list in the pricing subtitle (hard moves, match preparation, mistakes summary) matches "Pro features listed".
- Situations (the train with no signal, last night's blitz, the evening session) illustrate features already claimed (offline training, game sync, daily reminder); they add no feature.
