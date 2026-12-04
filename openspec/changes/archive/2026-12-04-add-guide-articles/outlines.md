# Guide outlines

One outline per guide (design D1). Each language's text is written from it, not from another language's text. Every move sequence below was played through chess.js 1.4 and its final FEN is the one given; the Lucena position and the position after its bridge were checked with the lichess 7-piece tablebase (`tablebase.lichess.ovh`, 2026-12-04). Diagrams are drawn with `npm run diagram` into `public/blog/diagrams/<slug>-<n>.svg`, one set per language slug.

Shared rules for the three guides:

- Reader: a club or online player who already plays openings and wants a method. Voice: `docs/voice.md` (situations from real games, short sentences, the glossary of each language).
- Length: 1,000 to 2,000 words. One method the reader can apply this week.
- Links: each guide links to the two others and to the FSRS article (`fsrs-vs-sm-2`) in its language, where it touches their subject, not in a "see also" list.
- The app appears once in the body, at the step it serves (D3), plus the standard end card. Claims only from the app's README and store listing. No Pro feature presented as free: game analysis and daily learning/review are free within the daily quotas; the mistakes summary by theme, hard variations, match preparation and the Stockfish audit are Pro.
- Numbers only with a source (D4). The guides need few: the method needs none.

## 1. How to learn a chess opening

**Slugs**: fr `apprendre-une-ouverture-aux-echecs`, en `how-to-learn-a-chess-opening`, es `como-aprender-una-apertura-de-ajedrez`, pt-br `como-aprender-uma-abertura-de-xadrez`.

**The method the reader leaves with**: choose few lines, understand what each move is for, learn the line as a whole sequence, review it at growing intervals, test it in games and fix what broke.

**Opening situation**: you studied a line for an evening; two weeks later the opponent plays it, and by move 9 your mind goes blank. Not a talent problem: a method problem (learning once, never reviewing).

**Sections**

1. *Choose few lines, and one answer to each.* One reply to 1.e4 and one to 1.d4 as Black, one first move as White. Pick by the positions you like (open and tactical, or slow and structured), not by the latest fashion. Depth follows your games: learn the moves your opponents actually play first.
2. *Understand before memorising.* For each move, the idea in one sentence. Example: the Ruy Lopez, 1.e4 e5 2.Nf3 Nc6 3.Bb5: the bishop pressures the knight that defends e5. Black's most common answer, 3...a6, asks the bishop a question at once (the Morphy Defence). A move you understand is a move you can find again when memory fails.
   - Diagram 1: Ruy Lopez after 3.Bb5, Black to move, from Black's side (`--flip`), arrow a7a6. FEN `r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3`. Alt: the Ruy Lopez position after 1.e4 e5 2.Nf3 Nc6 3.Bb5, Black to move.
3. *Know the plan of the middlegame you reach.* Openings end in structures. Example: the Queen's Gambit Declined, Exchange Variation (1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5 5.Bg5 Be7 6.e3 O-O 7.Bd3 Nbd7 8.Qc2 c6): White's classic plan is the minority attack, b4-b5 to leave Black a weak c-pawn. Knowing the plan tells you what to do once the book ends.
   - Diagram 2: QGD Exchange after 8...c6, White to move, arrows b2b4 and b4b5. FEN `r1bq1rk1/pp1nbppp/2p2n2/3p2B1/3P4/2NBP3/PPQ2PPP/R3K1NR w KQ - 0 9`. Alt: Queen's Gambit Declined, Exchange Variation, after 8...c6, White to move.
4. *Learn whole variations, not isolated positions.* In a game you play a sequence: the move that follows depends on the one before. Replay the line from move 1 to its end, from memory, before checking. Recall beats rereading: testing yourself improves long-term retention more than restudying (Roediger & Karpicke 2006).
5. *Review at growing intervals.* Review a line just before you would forget it: the next day, then a few days later, then weeks. Spaced practice beats massed practice across hundreds of experiments (Cepeda et al. 2006). Link to the FSRS article for how a scheduler decides "just before". **App mention (D3)**: Caïssio schedules each move of your repertoire with FSRS and has you replay whole variations, as in a game; twelve ready-made repertoires (Ruy Lopez among them) to start from.
6. *Test it in games, then fix the gaps.* Play the line in blitz or rapid; after the game, find the move where you or your opponent left the book. A gap you found this way is the next thing to learn. Link to the analysis guide.
7. *Closing*: a week with this method (choose, understand, learn one variation a day, review, play). Link to the improve guide for where openings fit in the week.

**Sources**: Cepeda, Pashler, Vul, Wixted & Rohrer (2006), "Distributed practice in verbal recall tasks", *Psychological Bulletin* 132(3), 354–380, doi:10.1037/0033-2909.132.3.354 (839 assessments, 317 experiments); Roediger & Karpicke (2006), "Test-enhanced learning", *Psychological Science* 17(3), 249–255, doi:10.1111/j.1467-9280.2006.01693.x. Chess content checked against: Wikipedia "Ruy Lopez" (3...a6 Morphy Defence), "Minority attack" (QGD Exchange).

## 2. How to analyse your chess games

**Slugs**: fr `analyser-ses-parties-d-echecs`, en `how-to-analyze-your-chess-games`, es `como-analizar-tus-partidas-de-ajedrez`, pt-br `como-analisar-suas-partidas-de-xadrez`.

**The method the reader leaves with**: alone first, then the critical moments, then the opening against your repertoire, then the engine, then one to three lessons written down.

**Opening situation**: last night's blitz, lost. You open the engine, see a red bar at move 23, sigh, start the next game. Nothing learnt: the engine told you *where*, not *why* you missed it.

**Sections**

0. *Which games to analyse* (added while writing French): not every blitz; the slow, club and tournament games, and blitz games that left a precise doubt. Wins too: they hide errors the opponent did not punish. Online, the time spent per move flags critical moments.
1. *Right after the game, without the engine.* Replay it while you still remember what you were thinking. Write down your thoughts at the moments that mattered: what you feared, what you planned, what you missed. This is the only part no engine can give you.
2. *Find the critical moments.* Where the position changed character: a capture you could have refused, a plan you chose, the move you spent five minutes on, the moment the clock ran low. Mark the moves you think were mistakes, and for each say why. These marks are your guess; the engine will grade them.
3. *Check the opening against your repertoire.* Where did the game leave your prep: did the opponent deviate, or did you forget? Example: 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4, a dubious move that sets a trap. Taking on e5 looks free; 4.Nxe5?? Qg5! hits e5 and g2, and 5.Nxf7?? Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3# ends it. If you took the bait, the lesson is not "learn this trap" but "when an opponent leaves the book, ask what their move threatens".
   - Diagram 1: after 3...Nd4, White to move, arrow f3e5 (the tempting capture). FEN `r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4`. Alt: Italian Game after 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4, White to move.
   - Diagram 2: the final mate after 7...Nf3#. FEN `r1b1kbnr/pppp1Npp/8/8/4q3/5n2/PPPPBP1P/RNBQKR2 w Qkq - 2 8`. Alt: checkmate by the black knight on f3 after 7.Be2, White is mated. (Optional if the text runs long.)
   Link to the opening guide: the gap you just found is the next line to learn.
4. *Then the engine, at the moments you marked.* Compare: errors you saw, errors you missed (blind spots), marks that were fine (false alarms). At each real error, look for the better move yourself before reading the engine's line; ask what made you miss it (a piece left hanging, a fork, a weakened king, time trouble). Do not chase every small evaluation swing.
   **App mention (D3)**: Caïssio does this order for you: you replay the game blind and mark your errors, the offline Stockfish analysis stays hidden until you reveal it, then each error is shown as seen or as a blind spot. Games come in from lichess and chess.com or are entered by hand.
5. *Write down one to three lessons.* By theme, in a sentence each: "I take on e5 without checking what the knight on d4 threatens". Over ten games, the themes that repeat are your training plan. Link to the improve guide.
6. *Closing*: a 20-minute routine after each serious game (alone, critical moments, opening, engine, lessons).

**Sources**: no numbers. Chess content checked against: Wikipedia "Blackburne Shilling Gambit" (the 4.Nxe5? Qg5 trap); line verified with chess.js (mate confirmed).

## 3. How to improve at chess

**Slugs**: fr `progresser-aux-echecs`, en `how-to-improve-at-chess`, es `como-mejorar-en-ajedrez`, pt-br `como-melhorar-no-xadrez`.

**The method the reader leaves with**: a weekly plan with five ingredients (play, tactics, openings, endgames, analysis), sized to the time the reader has.

**Opening situation**: two hundred blitz games this month, rating unchanged. Playing a lot is not the same as training.

**Sections**

1. *Play games long enough to think.* Rapid or longer (for example 15+10) for the games you want to learn from; blitz is fine for fun and for testing openings. Fewer, longer, analysed games. Use the time: before each move, three questions in order (what does the last move threaten? my checks, captures and threats? what do I leave undefended?) (added while writing French).
2. *Tactics, a little every day.* Puzzles train pattern recognition: forks, pins, hanging pieces. Short daily sessions beat a long weekly one (spacing, link to the FSRS article for the principle). Solve before moving, as in a game. Keep the missed puzzles and redo them a few days later (added while writing French).
3. *Openings, a short slot.* Enough to reach a middlegame you understand; not the bulk of the week. Review what you know rather than adding new lines every week. Link to the opening guide. **App mention (D3)**: the daily Caïssio session fits this slot: due moves grouped into as few whole variations as possible, a few minutes a day.
4. *Endgames: a few positions you must know.* King and pawn basics, then the rook endgames that come up in every club game. Example: the Lucena position, the winning method with a rook and a pawn on the seventh: "building a bridge" with 1.Rf4!, then the king walks out and the rook blocks the checks on d4.
   - Diagram 1: Lucena, White to move, arrow f1f4. FEN `3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 0 1`. Alt: Lucena position, White king on d8, pawn on d7, rook on f1; Black king on g7, rook on c2; White to move.
   - Then the Philidor position, its defensive counterpart, in a sentence and a link (Wikipedia "Philidor position"): the defending rook holds the third rank from its side until the pawn advances, then checks from behind (added while writing French).
   - Diagram 2: after 1.Rf4 Rc1 2.Ke7 Re1+ 3.Kd6 Rd1+ 4.Ke6 Re1+ 5.Kd5 Rd1+ 6.Rd4, Black to move, the checks are over. FEN `8/3P2k1/8/3K4/3R4/8/8/3r4 b - - 11 6`. Alt: the bridge built, White rook on d4 shielding the king on d5, Black to move.
5. *Analyse your serious games.* The step that turns games into lessons. Link to the analysis guide.
6. *A sample week* (a table): for about 30 minutes a day and two longer games a week. Rows: day, what, how long. Weekday slots: tactics 15 min + openings review 10 min; one endgame position a week; two rapid games and their analysis at the weekend. Adjustable: halve everything for 15 minutes a day, keep the proportions.
7. *Closing*: measure progress over months, not days; the lessons from your analyses tell you what to change in the plan.

**Sources**: no numbers beyond the time plan, which is a suggestion, not a claim. Chess content checked against: Wikipedia "Lucena position" (bridge on the fourth rank, 1.Rf4), the lichess tablebase (Lucena with White to move: win; after 6.Rd4 with Black to move: loss for Black).
