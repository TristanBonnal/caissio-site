# Opening page outlines

One outline per ready-made repertoire (design D8). Each language's page is written from its outline, not from another language's text. The lines, chapter names, notes and diagrams come from the app (`app/data/starters.json`) and are rendered by the chapter blocks: the written text explains them, it does not repeat them.

Shared rules for the twelve pages:

- Reader: a club or online player who searched for the opening by name, often deciding whether to adopt it. Voice: `docs/voice.md` (situations from real games, short sentences, the glossary of each language, "vous" in French).
- Length: 800 to 1,500 words of written text (`check:content`). Order (spec): who it suits and the idea, one paragraph per chapter in the app's order, then 3 to 5 questions in the front matter.
- Each chapter paragraph gives the plan after the line and the usual mistake in it, with at most one short move sequence; the main line, notes and side lines are already on the page.
- The app appears in the call-to-action card only, plus once in the body at most, where the repertoire is mentioned as ready to train. Claims only from the app's README and store listing: the ready-made repertoires are free and outside the free plan's cap.
- Numbers only with a source (D4). The outlines below need none: no popularity figures, no win rates (out of scope).
- Every move sequence quoted below was played through chess.js 1.4: either it is a line of the app's repertoire, or it is listed under "Extra lines checked" with its final FEN.
- Questions: phrased as players search them in each language. They are drafted from common query patterns, not from measured search data: before writing each batch, check them against Google's suggestions in the language and, once pages are indexed, against Search Console queries, and replace any that nobody asks.
- Titles: at most 50 characters before " | Caïssio", containing the opening's name as written in the language (spec), search-first ("Caro-Kann : plans, variantes et pièges").

## 1. Italian Game (`italian`, White)

**Slugs**: fr `partie-italienne`, en `italian-game`, es `apertura-italiana`, pt-br `abertura-italiana`.

**Idea**: 3.Bc4 aims at f7, the square only the king defends. The modern way is slow: c3, d3, castle, Re1, Bb3, h3, then the knight goes Nbd2-f1-g3 towards f5, and d4 comes only when everything is ready.

**Who it suits**: players who want classical development and a plan they can repeat in every game, with fewer forced lines than the Ruy Lopez and attacking chances on the kingside. A good first 1.e4 e5 weapon for club players.

**Chapters**

1. *The basics*: 3...Bc5 4.c3, the move that prepares d4. Plan: build the pawn centre, castle before opening it. Usual mistake: pushing d4 while the king is still on e1; after ...exd4 and ...Bb4+ or ...d5 the centre opens against your own king.
2. *Giuoco Piano*: the Giuoco Pianissimo with d3. Plan: Bb3 before ...Na5 or ...b5 can chase the bishop, h3 against ...Bg4, Nbd2-f1-g3, then d4 or a kingside push. Usual mistake: skipping h3; ...Bg4 pins the f3 knight and ...Nd4 adds pressure on it.
3. *Two Knights*: 4.d3 instead of 4.Ng5: no Fried Liver theory, the game usually transposes to the Pianissimo. Plan: same set-up; against ...Be7 and ...Na5, keep the bishop with Bb5 and Ba4-c2. Usual mistake: lunging at f7 with Ng5 without knowing the replies; 4.d3 exists to avoid that.
4. *Other defenses*: against the passive 3...Be7 or 3...d6, open the centre at once with d4. Against 3...Nd4, the Blackburne-Shilling trap: 4.Nxe5? Qg5! hits e5 and g2. Plan: trade with 4.Nxd4 and castle; if Black's bishop comes to c5 loose, Bxf7+ and Qh5+ win it (app line). Usual mistake: taking on e5 because it looks free.
5. *Philidor and Petrov*: Black avoids 2...Nc6. Philidor: d4 at once. Petrov: 3.Nxe5 d6 4.Nf3 Nxe4 5.d4, a sound equal position. Stafford Gambit: 4.Nxc6 dxc6 5.d3, and the traps disappear. Usual mistake: after 3.Nxe5 Nxe4?, missing 4.Qe2, which wins material; the app's note shows 4...Nf6?? 5.Nc6+ winning the queen.

**Questions** (fr / en / es / pt-br)

- Is the Italian Game good for beginners? / La partie italienne est-elle une bonne ouverture pour débuter ? / ¿Es buena la apertura italiana para principiantes? / A abertura italiana é boa para iniciantes?
- What is the difference between the Giuoco Piano and the Giuoco Pianissimo? / Quelle différence entre Giuoco Piano et Giuoco Pianissimo ? / ¿Qué diferencia hay entre Giuoco Piano y Giuoco Pianissimo? / Qual a diferença entre Giuoco Piano e Giuoco Pianissimo?
- How do you answer the Two Knights Defense? / Que jouer contre la défense des deux cavaliers ? / ¿Qué jugar contra la defensa de los dos caballos? / Como jogar contra a defesa dos dois cavalos?
- Italian Game or Ruy Lopez? / Partie italienne ou partie espagnole ? / ¿Italiana o española? / Italiana ou Ruy López?

**Related (D7)**: `open_games`, `ruy_lopez`.

**Sources**: Wikipedia "Italian Game", "Giuoco Piano", "Two Knights Defense", "Blackburne Shilling Gambit", "Petrov's Defence".

## 2. London System (`london`, White)

**Slugs**: fr `systeme-de-londres`, en `london-system`, es `sistema-londres`, pt-br `sistema-londres`.

**Idea**: 2.Bf4 before e3, so the bishop is not shut in; then the c3-d4-e3 triangle, Nbd2, Bd3 and Ne5. The same set-up against almost everything Black plays.

**Who it suits**: players with little time for theory who want a system, solid positions and a clear plan; it is easy to start and deep enough to keep for years.

**Chapters**

1. *The basics*: 1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3. Plan: develop in the same order every game. Usual mistake: e3 before Bf4, which leaves the bishop behind the pawn chain: the London's whole point is lost.
2. *Against 1…d5*: Bd6 is met by Bg3 (if ...Bxg3, hxg3 opens the h-file); c3 against ...c5; Nbd2, Bd3, then Ne5 backed by d4 and the bishop. Usual mistake: forgetting b2 when Black plays ...c5 and ...Qb6; the app answers with Qb3, offering the queen trade.
3. *Against 1…Nf6*: against a King's Indian set-up, Be2 rather than Bd3 and h3 to give the bishop h2. Plan: keep the triangle, castle, meet ...c5 with c3. Usual mistake: Bd3 against the King's Indian; after ...e5 and ...e4 the pawn forks the d3 bishop and the f3 knight (extra line A).

**Questions**

- Is the London System good for beginners? / Le système de Londres est-il une bonne ouverture pour débuter ? / ¿Es bueno el Sistema Londres para principiantes? / O Sistema Londres é bom para iniciantes?
- What to do against ...Qb6 in the London? / Que faire contre ...Db6 dans le système de Londres ? / ¿Qué hacer contra ...Db6 en el Sistema Londres? / O que fazer contra ...Db6 no Sistema Londres?
- How to play the London against the King's Indian? / Système de Londres contre l'Est-indienne : quel plan ? / ¿Cómo jugar el Londres contra la India de Rey? / Como jogar o Londres contra a Índia do Rei?
- London System or Queen's Gambit? / Système de Londres ou gambit Dame ? / ¿Sistema Londres o Gambito de Dama? / Sistema Londres ou Gambito da Dama?

**Related (D7)**: `queens_gambit_declined`, `slav`.

**Sources**: Wikipedia "London System".

## 3. Ruy Lopez (`ruy_lopez`, White)

**Slugs**: fr `partie-espagnole`, en `ruy-lopez`, es `apertura-espanola`, pt-br `ruy-lopez`.

**Idea**: 3.Bb5 attacks the knight that guards e5. The pressure builds slowly: castle, Re1, c3 and d4, h3, and the Nbd2-f1-g3 manoeuvre.

**Who it suits**: players who like long strategic games and are ready for more theory than in the Italian; the opening of the world's best players for a century and a half.

**Chapters**

1. *The basics*: 3...a6 4.Ba4 keeps the pin in reserve. Usual mistake: taking on c6 and then on e5: after 4.Bxc6 dxc6 5.Nxe5? Qd4 forks e5 and e4 and wins the pawn back (extra line B; the app's note on 3...a6 says the same from Black's side).
2. *Closed Ruy Lopez*: the Chigorin set-up. Plan: c3 and d4, Nbd2-f1-g3, pressure on the kingside while Black expands on the queenside. Usual mistake: after 7...O-O, playing 8.c3 without knowing the Marshall Attack (8...d5); the app plays 8.h3 and sidesteps it.
3. *Open and Arkhangelsk*: against 5...Nxe4, 6.d4 opens the centre while Black's king is still there and the pawn comes back. Against the Arkhangelsk (5...b5 and ...Bc5), a4 hits the queenside. Usual mistake: trying to win e4 back slowly with Re1 instead of striking the centre.
4. *Berlin Defense*: 4.d3 holds e4 and avoids the Berlin endgame (4.O-O Nxe4), where queens come off early. Plan: the slow set-up of the Closed Ruy. Usual mistake: entering the Berlin endgame without knowing it; it is famous for being hard to beat.
5. *Other defenses*: 3...Bc5 (c3, d4, Bg5, a4), 3...d6 (d4), 3...Nd4 (trade and castle), the Schliemann 3...f5 (4.d3 holds e4). Usual mistake: accepting the Schliemann's complications with exf5 and no preparation.
6. *Philidor and Petrov*: the same answers as in the Italian (d4 against the Philidor, 3.Nxe5 against the Petrov).

**Questions**

- Is the Ruy Lopez better than the Italian? / Partie espagnole ou partie italienne : laquelle choisir ? / ¿Es mejor la española que la italiana? / A Ruy López é melhor que a Italiana?
- How to avoid the Marshall Attack? / Comment éviter l'attaque Marshall ? / ¿Cómo evitar el ataque Marshall? / Como evitar o ataque Marshall?
- What is the Berlin Defense? / Qu'est-ce que la défense berlinoise ? / ¿Qué es la defensa berlinesa? / O que é a defesa Berlim?
- Why is it called the Spanish Game / Ruy Lopez? / Pourquoi « partie espagnole » ? / ¿Por qué se llama apertura española? / Por que se chama Ruy López?

**Related (D7)**: `open_games`, `italian`.

**Sources**: Wikipedia "Ruy Lopez" (history of the name, Morphy Defence, 5.Bxc6 dxc6 6.Nxe5? Qd4), "Marshall Attack", "Berlin Defence".

## 4. Queen's Gambit (`queens_gambit`, White)

**Slugs**: fr `gambit-dame`, en `queens-gambit`, es `gambito-de-dama`, pt-br `gambito-da-dama`.

**Idea**: 2.c4 attacks d5. Not a real gambit: the pawn always comes back. Against the Declined, the exchange fixes the Carlsbad structure and the plan is the minority attack b4-b5.

**Who it suits**: players who like a central fight with clear structures and plans that recur, from club level to the world championship.

**Chapters**

1. *The basics*: 3.Nc3 Nf6 4.cxd5, the Exchange Variation. Plan: fix the structure first.
2. *Queen's Gambit Declined*: Bg5, e3, Bd3, Qc2, Nf3, castle, Rab1, then b4-b5 against c6. Side lines: 3...Be7 (Bf4, then g4 and h4 against ...Bf5), the Tarrasch 3...c5 (an isolated pawn to besiege with g3 and Bg2), 4...Nxd5 (5.e4 takes the centre). Usual mistake: pushing b5 before the rook is on b1 and the pieces cover the queenside: the attack stalls while Black plays on the kingside.
3. *Slav*: 4...dxc4 5.a4 stops ...b5 and the pawn comes back with e3 and Bxc4. Usual mistake: forgetting a4, after which ...b5 keeps the pawn.
4. *Queen's Gambit Accepted*: e3 and Bxc4, then castle and a4 against ...b5. If Black plays ...Bg4 early, Qb3 hits b7. Usual mistake: chasing the c4 pawn with the queen instead of developing.
5. *Albin and Chigorin*: against the Albin Countergambit, keep the pawn with Nf3, g3 and Bg2. Usual mistake: 4.e3?, the Lasker Trap: 4...Bb4+ 5.Bd2 dxe3 6.Bxb4 exf2+ 7.Ke2 fxg1=N+ (extra line C). Against the Chigorin, 3.Nf3, then cxd5 and e3.

**Questions**

- Is the Queen's Gambit really a gambit? / Le gambit Dame est-il vraiment un gambit ? / ¿El Gambito de Dama es realmente un gambito? / O Gambito da Dama é mesmo um gambito?
- What is the minority attack? / Qu'est-ce que l'attaque de minorité ? / ¿Qué es el ataque de minorías? / O que é o ataque de minoria?
- What to play against the Albin Countergambit? / Que jouer contre le contre-gambit Albin ? / ¿Qué jugar contra el contragambito Albin? / O que jogar contra o contragambito Albin?
- Queen's Gambit or London System for a beginner? / Gambit Dame ou système de Londres pour débuter ? / ¿Gambito de Dama o Sistema Londres para empezar? / Gambito da Dama ou Sistema Londres para iniciantes?

**Related (D7)**: `queens_gambit_declined`, `slav`.

**Sources**: Wikipedia "Queen's Gambit", "Minority attack", "Albin Countergambit" (Lasker Trap), "Queen's Gambit Accepted".

## 5. English Opening (`english`, White)

**Slugs**: fr `partie-anglaise`, en `english-opening`, es `apertura-inglesa`, pt-br `abertura-inglesa`.

**Idea**: 1.c4 controls d5 from the side, a Sicilian with an extra tempo. Nc3, g3 and Bg2, then play on the queenside: Rb1, b4-b5.

**Who it suits**: positional players who like flexible, slow positions and want to avoid the main 1.e4 and 1.d4 theory.

**Chapters**

1. *The basics*: 1.c4 e5 2.Nc3 Nf6 3.Nf3 Nc6 4.g3. Plan: fianchetto, castle, then choose between d4 and the queenside push.
2. *Reversed Sicilian*: 4...d5 5.cxd5 Nxd5 6.Bg2: the g2 bishop bears down on the long diagonal. Against the closed set-ups (2...Nc6 3.g3 g6), Rb1, a3 and b4-b5. Usual mistake: mixing plans, pushing d4 and the queenside pawns at once; choose by Black's set-up.
3. *Symmetrical*: castle, then d4 opens the long diagonal for the g2 bishop. Usual mistake: staying passive in the symmetry and letting Black play ...d5 first.
4. *Anglo-Indian*: against the King's Indian set-up, the same Rb1 and b4-b5 plan. Against 2...e6, d4 and Bf4 (on g5 it would pin nothing after ...Be7); against 2...d5, cxd5 and bxc3 open the b-file. Usual mistake: transposing to a 1.d4 opening you do not know; the app's moves keep you in known ground.
5. *Other replies*: 1...e6, 1...c6 and the Dutch 1...f5: Nf3, g3, Bg2, castle, then b3 and Bb2 or d3. Usual mistake: committing the centre pawns early, which gives Black targets.

**Questions**

- Is the English Opening good for beginners? / La partie anglaise est-elle une bonne ouverture pour débuter ? / ¿Es buena la apertura inglesa para principiantes? / A abertura inglesa é boa para iniciantes?
- What is the plan in the English Opening? / Quel est le plan dans la partie anglaise ? / ¿Cuál es el plan en la apertura inglesa? / Qual é o plano na abertura inglesa?
- How to answer 1...e5 in the English? / Que jouer contre 1...e5 dans l'anglaise ? / ¿Qué jugar contra 1...e5 en la inglesa? / Como jogar contra 1...e5 na inglesa?
- English Opening or 1.d4? / Partie anglaise ou 1.d4 ? / ¿Apertura inglesa o 1.d4? / Abertura inglesa ou 1.d4?

**Related (D7)**: `queens_gambit`, `slav`.

**Sources**: Wikipedia "English Opening".

## 6. 1.e4: Alapin and Advance (`e4_others`, White)

**Slugs (final)**: fr `1-e4-alapin-et-avance`, en `1-e4-alapin-and-advance`, es `1-e4-alapin-y-avance`, pt-br `1-e4-alapin-e-avanco`. The leading "1-e4" matches the name the app gives the repertoire and the searches for a 1.e4 repertoire; "Alapin" is the most searched of its parts.

**Idea**: a 1.e4 repertoire against everything but 1...e5: c3 and d4 against the Sicilian (Alapin), e5 against the French and the Caro-Kann (Advance), Nc3 against the Scandinavian, the 150 Attack against the Pirc.

**Who it suits**: 1.e4 players who want space and clear plans without the Open Sicilian's theory.

**Chapters**

1. *The basics*: 1.e4 c5 2.c3 d5 3.exd5 Qxd5 4.d4.
2. *Alapin Sicilian*: after ...cxd4 cxd4, White often has an isolated pawn on d4: space and active pieces in exchange for a weakness. Against 2...Nf6, 3.e5 chases the knight. Usual mistake: trading minor pieces in the isolated pawn positions; the pawn is a strength while pieces are on, a weakness in the endgame.
3. *French, Advance*: c3 supports d4, a3 prepares b4; against ...c4, Nbd2 and Rb1 aim for b3. Usual mistake: 6.Bd3 without knowing the Milner-Barry Gambit; after ...cxd4 cxd4 Bd7 O-O, Black can take on d4 (extra line D).
4. *Caro-Kann, Advance*: the Short Variation, Nf3, Be2 and castle without rushing. Usual mistake: chasing the f5 bishop with g4 and h4 unprepared; the pawns advance and the king has no shelter.
5. *Scandinavian*: 3.Nc3 chases the queen with tempo; d4, Nf3, Bc4. Usual mistake: chasing the queen with pawn moves and falling behind in development.
6. *Pirc and Alekhine*: Be3, Qd2, f3, then Bh6 to trade the g7 bishop, and long castling (the 150 Attack). Against the Alekhine, e5 and the calm d4, Nf3. Usual mistake: pushing g4 and h4 before the king is safe while Black's ...b5-b4 hits c3.

**Questions**

- What is the Alapin Sicilian? / Qu'est-ce que la variante Alapine de la Sicilienne ? / ¿Qué es la variante Alapin de la siciliana? / O que é a variante Alapin da siciliana?
- How to play against the Caro-Kann as White? / Comment jouer contre la Caro-Kann avec les blancs ? / ¿Cómo jugar contra la Caro-Kann con blancas? / Como jogar contra a Caro-Kann de brancas?
- Advance Variation against the French: what plan? / Variante d'avance contre la Française : quel plan ? / ¿Qué plan seguir en la variante del avance de la francesa? / Qual o plano na variante do avanço contra a francesa?
- What is the 150 Attack? / Qu'est-ce que l'attaque 150 ? / ¿Qué es el ataque 150? / O que é o ataque 150?

**Related (D7)**: `sicilian`, `caro_kann`, `french`.

**Sources**: Wikipedia "Sicilian Defence, Alapin Variation", "French Defence" (Advance, Milner-Barry Gambit), "Caro–Kann Defence" (Advance, Short Variation), "Scandinavian Defense", "Pirc Defence" (150 Attack).

## 7. Caro-Kann (`caro_kann`, Black)

**Slugs**: fr `caro-kann`, en `caro-kann-defense`, es `defensa-caro-kann`, pt-br `defesa-caro-kann`.

**Idea**: ...c6 prepares ...d5 without shutting in the c8 bishop, unlike the French. The bishop comes out before ...e6, then ...c5 strikes d4.

**Who it suits**: players who want a sound structure against 1.e4, fewer sharp lines than the Sicilian, and endgames they are not afraid of.

**Chapters**

1. *The basics*: 1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nf3 e6. Usual mistake: ...e6 before ...Bf5, which shuts the bishop in and gives a French without its counterplay (extra line E).
2. *Advance Variation*: ...c5 strikes the chain at its base, ...Nc6 and ...Ne7 come next. Against 4.h4, ...h5 at once; against 4.Nc3 and g4, the bishop drops to g6 and h7. Usual mistake: forgetting ...h5 against h4; h5 then chases the bishop.
3. *Classical Variation*: ...Bf5, ...Bg6, ...h6 so the bishop can drop to h7, ...Nd7 against Ne5, then ...e6, ...Ngf6 and ...c5 later. Usual mistake: leaving out ...Nd7; Ne5 then hits the g6 bishop.
4. *Exchange, Panov and Fantasy*: in the Exchange, ...Bg4 because Bd3 rules out ...Bf5, ...Qd7 against Qb3, then the minority attack ...b5-b4 with colours reversed. In the Panov, the isolated d4 pawn: blockade d5 and trade pieces. Usual mistake: missing Qb3's attack on b7.
5. *Other second moves*: the Two Knights (2.Nc3, 3.Nf3): ...Bg4 and ...Bxf3 give the bishop pair for a solid centre and quick development. Usual mistake: trying to keep the bishop at all costs.

**Questions**

- Is the Caro-Kann good for beginners? / La Caro-Kann est-elle une bonne défense pour débuter ? / ¿Es buena la Caro-Kann para principiantes? / A Caro-Kann é boa para iniciantes?
- How to play against the Advance Variation? / Comment jouer contre la variante d'avance de la Caro-Kann ? / ¿Cómo jugar contra la variante del avance de la Caro-Kann? / Como jogar contra a variante do avanço da Caro-Kann?
- Caro-Kann or French? / Caro-Kann ou défense française ? / ¿Caro-Kann o francesa? / Caro-Kann ou francesa?
- Is the Caro-Kann passive? / La Caro-Kann est-elle passive ? / ¿Es pasiva la Caro-Kann? / A Caro-Kann é passiva?

**Related (D7)**: `e4_others`, `french`.

**Sources**: Wikipedia "Caro–Kann Defence".

## 8. Queen's Gambit Declined (`queens_gambit_declined`, Black)

**Slugs**: fr `gambit-dame-refuse`, en `queens-gambit-declined`, es `gambito-de-dama-rehusado`, pt-br `gambito-da-dama-recusado`.

**Idea**: ...e6 holds d5 and frees the f8 bishop, but shuts in the c8 bishop: the defence's whole challenge. ...Ne4 (Lasker) or the ...c5 and ...e5 breaks free the game.

**Who it suits**: classical, solid players who trust a sound structure and like to equalise first, then play.

**Chapters**

1. *The basics*: 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7.
2. *Queen's Gambit*: the Lasker Defence, ...h6 and ...Ne4, trades two pairs of minor pieces; after ...exd5 the c8 bishop breathes. In the Exchange (4.cxd5), active pieces against the minority attack: ...Nf8-g6, ...Ne4. Usual mistake: staying passive and never freeing the c8 bishop; plan ...e5 or ...c5 from the start.
3. *Catalan*: the Open Catalan, ...dxc4, ...a6 and ...b5 gaining time on the queen, then ...Bb7 against the g2 bishop. Usual mistake: holding on to the c4 pawn instead of developing; the long diagonal against b7 is the real danger.
4. *London, Colle and Blackmar*: ...c5 early hits d4 before White's set-up is complete; against the Blackmar-Diemer, a pawn up, ...e6 and ...Be7 (the Euwe Defence). Usual mistake: waiting; against a system, the early ...c5 is what makes it uncomfortable.
5. *1.c4 and 1.Nf3*: 1...e6 and ...d5 reach the Queen's Gambit Declined structure. Usual mistake: letting White fianchetto and take the centre while Black has not committed; ...d5 early fixes the structure you know.

**Questions**

- Is the Queen's Gambit Declined good for beginners? / Le gambit Dame refusé est-il une bonne défense pour débuter ? / ¿Es bueno el Gambito de Dama Rehusado para principiantes? / O Gambito da Dama Recusado é bom para iniciantes?
- How does Black free the c8 bishop? / Comment libérer le fou c8 dans le gambit Dame refusé ? / ¿Cómo liberar el alfil de c8 en el Gambito de Dama Rehusado? / Como liberar o bispo de c8 no Gambito da Dama Recusado?
- What is the Lasker Defense? / Qu'est-ce que la défense Lasker ? / ¿Qué es la defensa Lasker? / O que é a defesa Lasker?
- Queen's Gambit Declined or Slav? / Gambit Dame refusé ou défense slave ? / ¿Gambito de Dama Rehusado o eslava? / Gambito da Dama Recusado ou eslava?

**Related (D7)**: `queens_gambit`, `london`, `slav`.

**Sources**: Wikipedia "Queen's Gambit Declined" (Lasker Defence), "Catalan Opening", "Blackmar–Diemer Gambit" (Euwe Defence).

## 9. Sicilian Najdorf (`sicilian`, Black)

**Slugs**: fr `sicilienne-najdorf`, en `sicilian-najdorf`, es `siciliana-najdorf`, pt-br `siciliana-najdorf`.

**Idea**: ...c5 unbalances the game from move one. After ...cxd4, Black keeps the central majority and the c-file; ...a6 takes b5 and prepares ...e5 or ...b5.

**Who it suits**: ambitious players who accept theory and sharp positions in exchange for winning chances with Black.

**Chapters**

1. *The basics*: 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6.
2. *Najdorf*: against 6.Be3, ...e5, ...Be6 and ...Nbd7; with opposite castling, ...b5-b4 races White's g4-g5. Against 6.Bg5, 6.Bc4, 6.Be2 and 6.h3, the app's lines. Usual mistake: forgetting the d5 square after ...e5; keep it covered with ...Be6 and ...Nbd7-f6, or White's knight lands there.
3. *Anti-Sicilians*: 3.Bb5+ (trade with ...Bd7), the Alapin 2.c3 (...Nf6), the Closed 2.Nc3, the Smith-Morra 2.d4 (decline with ...Nf6), 4.Qxd4 and the Maroczy 5.c4. Usual mistake: playing Najdorf moves on autopilot against a different set-up; each anti-Sicilian has its own short plan.

**Questions**

- Is the Najdorf too hard for beginners? / La Najdorf est-elle trop difficile pour débuter ? / ¿Es demasiado difícil la Najdorf para principiantes? / A Najdorf é difícil demais para iniciantes?
- Why play ...a6 in the Najdorf? / Pourquoi ...a6 dans la Najdorf ? / ¿Por qué ...a6 en la Najdorf? / Por que ...a6 na Najdorf?
- What is the English Attack? / Qu'est-ce que l'attaque anglaise contre la Najdorf ? / ¿Qué es el ataque inglés en la Najdorf? / O que é o ataque inglês na Najdorf?
- What to play against the Alapin? / Que jouer contre la variante Alapine ? / ¿Qué jugar contra la Alapin? / O que jogar contra a Alapin?

**Related (D7)**: `e4_others`, `caro_kann`.

**Sources**: Wikipedia "Sicilian Defence, Najdorf Variation" (English Attack), "Sicilian Defence" (anti-Sicilians).

## 10. French Defense (`french`, Black)

**Slugs**: fr `defense-francaise`, en `french-defense`, es `defensa-francesa`, pt-br `defesa-francesa`.

**Idea**: ...e6 and ...d5, a solid structure at the cost of a shut-in c8 bishop; then ...c5 strikes the base of White's chain and ...f6 its head.

**Who it suits**: players who like closed, strategic positions with counterattack, and who do not mind a less active bishop.

**Chapters**

1. *The basics*: 1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6.
2. *Advance Variation*: ...Qb6 presses d4 and eyes b2; against 6.a3, ...c4 locks the queenside and stops b4. Against 6.Bd3, the Milner-Barry Gambit: the pawn on d4 can be taken (extra line D). Usual mistake: releasing the tension with an early ...cxd4 when White recaptures with the pawn and keeps the chain.
3. *Classical Variation*: 4.e5 Nfd7 5.f4 c5, then ...Nc6, ...cxd4 and ...Bc5 against the e3 bishop. Against 4.Bg5, the Burn Variation ...dxe4: simple play and the bishop pair. Usual mistake: leaving d4 alone; the whole plan is pressure on it.
4. *Tarrasch Variation*: 3...c5 at once; 4.exd5 Qxd5 avoids the isolated pawn, the queen will be chased but the structure stays sound. Usual mistake: putting the queen where Nc3 or Bc4 hits it with tempo; follow the app's route (d5, then d6).
5. *Exchange and King's Indian Attack*: a symmetrical structure where the c8 bishop is free. Usual mistake: copying White's moves; activity decides symmetrical positions.

**Questions**

- Is the French Defense good for beginners? / La défense française est-elle une bonne défense pour débuter ? / ¿Es buena la defensa francesa para principiantes? / A defesa francesa é boa para iniciantes?
- What to do with the bad bishop in the French? / Que faire du mauvais fou dans la Française ? / ¿Qué hacer con el alfil malo en la francesa? / O que fazer com o bispo ruim na francesa?
- How to play against the Advance Variation? / Comment jouer contre la variante d'avance de la Française ? / ¿Cómo jugar contra la variante del avance de la francesa? / Como jogar contra a variante do avanço da francesa?
- French or Caro-Kann? / Française ou Caro-Kann ? / ¿Francesa o Caro-Kann? / Francesa ou Caro-Kann?

**Related (D7)**: `e4_others`, `caro_kann`.

**Sources**: Wikipedia "French Defence" (Advance, Classical, Burn, Tarrasch, Milner-Barry Gambit).

## 11. Open Games (1…e5) (`open_games`, Black)

**Slugs (final)**: fr `parties-ouvertes-1-e4-e5`, en `open-games-1-e4-e5`, es `aperturas-abiertas-1-e4-e5`, pt-br `aberturas-abertas-1-e4-e5`. They follow the name the app gives the repertoire and carry "1.e4 e5", the move players type when they look for an answer to 1.e4.

**Idea**: 1...e5 and 2...Nc6, the classical reply: the Morphy Defence against the Ruy Lopez, the Giuoco Piano against the Italian, and sound answers to the Scotch, the gambits and the rest.

**Who it suits**: players who want open, classical positions and the main roads of chess, with many games to learn from.

**Chapters**

1. *The basics*: 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6.
2. *Morphy Defense*: ...a6 questions the bishop; after Bxc6 dxc6, Nxe5? Qd4 wins the pawn back (extra line B). The Chigorin set-up: ...Na5, ...c5, ...Qc7 supporting e5. Usual mistake: after 4.Bxc6, taking back with the b-pawn by reflex; ...dxc6 opens lines for the c8 bishop and the queen, as the app's note says.
3. *Giuoco Piano*: ...Bc5 eyes f2 as White's bishop eyes f7. Against the Evans Gambit, ...Ba5 pins c3; against 5.d4, ...d5 answers the centre with the centre. Usual mistake: playing ...d6 and ...Nf6 slowly while White prepares d4 freely.
4. *Scotch and Four Knights*: after 5.Nxc6 bxc6 6.e5, ...Qe7 forces Qe2, which shuts in White's f1 bishop, and ...Ba6 pins c4. Usual mistake: moving the f6 knight passively instead of ...Qe7 and ...Nd5.
5. *Other second moves*: the King's Gambit (the Fischer Defence 3...d6, then ...g5), the Vienna (...d5), the Centre Game (...Nc6 with tempo on the queen). Usual mistake: 3...g5 before ...d6 against the King's Gambit; 4.h4 g4 5.Ne5 (the Kieseritzky, extra line F) shows why ...d6 comes first.

**Questions**

- What is the best answer to 1.e4 for beginners? / Que répondre à 1.e4 avec les noirs quand on débute ? / ¿Qué responder a 1.e4 con negras siendo principiante? / O que responder a 1.e4 de pretas para iniciantes?
- How to play against the Italian Game as Black? / Comment jouer contre la partie italienne avec les noirs ? / ¿Cómo jugar contra la italiana con negras? / Como jogar contra a italiana de pretas?
- How to answer the King's Gambit? / Que jouer contre le gambit du roi ? / ¿Qué jugar contra el gambito de rey? / O que jogar contra o gambito do rei?
- What is the Morphy Defense? / Qu'est-ce que la défense Morphy ? / ¿Qué es la defensa Morphy? / O que é a defesa Morphy?

**Related (D7)**: `italian`, `ruy_lopez`.

**Sources**: Wikipedia "Open Game", "Ruy Lopez" (Morphy Defence, Chigorin Variation), "Evans Gambit", "Scotch Game", "King's Gambit" (Fischer Defence, Kieseritzky Gambit).

## 12. Slav Defense (`slav`, Black)

**Slugs**: fr `defense-slave`, en `slav-defense`, es `defensa-eslava`, pt-br `defesa-eslava`.

**Idea**: ...c6 holds d5 without shutting in the c8 bishop, which comes out to f5 before ...e6. Unlike the Queen's Gambit Declined, the bishop is never the problem.

**Who it suits**: solid players who want a sound centre against 1.d4 and a good light-squared bishop.

**Chapters**

1. *The basics*: 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4.
2. *Main line*: 5.a4 Bf5, ...e6, ...Bb4 and ...Nbd7; against e4 the bishop goes to g6 and h5, and ...e5 frees the game. If White delays a4, ...b5 keeps the pawn (5.e3 b5, 5.e4 b5). Usual mistake: ...e6 before ...Bf5, which turns the Slav into a worse Queen's Gambit Declined.
3. *Quiet lines*: against 4.e3, ...Bf5 at once; against Nh4, ...Bg6 and hxg6 toward the centre, opening the h-file. Against the Exchange and Qb3, ...Bc8 guards b7. Usual mistake: forgetting b7 when the queen comes to b3.
4. *London, Colle and Blackmar*: ...c5 early against the London; ...Bf5 against the Colle; against the Blackmar-Diemer, the Euwe Defence. Usual mistake: waiting while White completes the system.

**Questions**

- Slav or Queen's Gambit Declined? / Défense slave ou gambit Dame refusé ? / ¿Eslava o Gambito de Dama Rehusado? / Eslava ou Gambito da Dama Recusado?
- Is the Slav Defense good for beginners? / La défense slave est-elle une bonne défense pour débuter ? / ¿Es buena la defensa eslava para principiantes? / A defesa eslava é boa para iniciantes?
- How to play the Slav against the London System? / Défense slave contre le système de Londres : que jouer ? / ¿Cómo jugar la eslava contra el Sistema Londres? / Como jogar a eslava contra o Sistema Londres?
- Why does Black take on c4 in the Slav? / Pourquoi prendre en c4 dans la slave ? / ¿Por qué tomar en c4 en la eslava? / Por que tomar em c4 na eslava?

**Related (D7)**: `queens_gambit`, `london`, `queens_gambit_declined`.

**Sources**: Wikipedia "Slav Defense".

## Extra lines checked

Played through chess.js 1.4 (2026-12-06), final FEN:

- A. London against the King's Indian, the fork: 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Nf3 O-O 5.Bd3 d6 6.O-O Nbd7 7.h3 e5 8.Bh2 e4. FEN `r1bq1rk1/pppn1pbp/3p1np1/8/3Pp3/3BPN1P/PPP2PPB/RN1Q1RK1 w - - 0 9`.
- B. Ruy Lopez Exchange, the pawn won back: 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 dxc6 5.Nxe5 Qd4. FEN `r1b1kbnr/1pp2ppp/p1p5/4N3/3qP3/8/PPPP1PPP/RNBQK2R w KQkq - 1 6`.
- C. Albin Countergambit, the Lasker Trap: 1.d4 d5 2.c4 e5 3.dxe5 d4 4.e3 Bb4+ 5.Bd2 dxe3 6.Bxb4 exf2+ 7.Ke2 fxg1=N+. FEN `rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP2K1PP/RN1Q1BnR w kq - 0 8`.
- D. French Advance, the Milner-Barry Gambit accepted: 1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Qb6 6.Bd3 cxd4 7.cxd4 Bd7 8.O-O Nxd4 9.Nxd4 Qxd4 10.Nc3. FEN `r3kbnr/pp1b1ppp/4p3/3pP3/3q4/2NB4/PP3PPP/R1BQ1RK1 b kq - 1 10`.
- E. Caro-Kann, the bishop shut in: 1.e4 c6 2.d4 d5 3.e5 e6. FEN `rnbqkbnr/pp3ppp/2p1p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4`.
- F. King's Gambit, the Kieseritzky: 1.e4 e5 2.f4 exf4 3.Nf3 g5 4.h4 g4 5.Ne5. FEN `rnbqkbnr/pppp1p1p/8/4N3/4PppP/8/PPPP2P1/RNBQKB1R b KQkq - 1 5`.
- Italian, the Blackburne-Shilling trap to the mate: 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nd4 4.Nxe5 Qg5 5.Nxf7 Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3#. FEN `r1b1kbnr/pppp1Npp/8/8/4q3/5n2/PPPPBP1P/RNBQKR2 w Qkq - 2 8` (checkmate).
- Petrov, the queen won: 1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4 4.Qe2 Nf6 5.Nc6+. FEN `rnbqkb1r/pppp1ppp/2N2n2/8/8/8/PPPPQPPP/RNB1KB1R b KQkq - 3 5`.
