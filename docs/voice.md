# Voice guide

How caissio.app sounds, in each language. It applies to every site text: home page, blog listing and articles, FAQ, calls to action, banners, 404, meta titles and descriptions. The privacy policy and the legal notice stay factual and legal; image alt texts stay descriptive, for screen-reader users.

## Shared rules

- **Register**: a club player talking to another. Direct, a little wry, never condescending, never salesy. The reader plays chess; do not explain what an opening is.
- **Situations, not features**: build each text on a moment of a real game (the opponent walks into your line, the move you prepared and forgot at move 9, last night's blitz, the rook endgame you misplayed), then say what Caïssio does about it.
- **Short sentences**: most under 20 words. One idea per sentence. A question is allowed when the reader would ask it.
- **Vocabulary**: use the glossary of the language. Jargon stays at what a player knows after a few months of online play; FAQ answers stay plain.
- **Write natively**: start from the message map (what the reader must take away, the facts, the keyword), never from another language's sentence. Idioms, situations and chess names are those of the language (3.Nc3 in English, 3.Cc3 in French, Spanish and Portuguese, 3.Sc3 in German).
- **Five languages**: every new page or article is written in French, English, Spanish, Portuguese and German, each natively. What's new is the exception: it follows the app, which ships notes in four languages.
- **Facts**: every feature, number and Free/Pro rule comes from the app repo (`README.md`, `docs/store-listing.md`, `openspec/specs/pro-subscription/spec.md`). A situation illustrates a feature; it never adds one. lichess and chess.com are services the app connects to, nothing more, and the "not affiliated" mention stays.
- **Lengths**: meta titles at most 60 characters once the template adds " | Caïssio", the home title included (it starts with the search phrase, the brand comes last), meta descriptions and article descriptions at most 155.
- **Key points**: every article lists 3 to 5 key points in its front matter (`takeaways:`, then one `  - "…"` line per point, after `date`), shown in the "L'essentiel" / "Key points" / "Lo esencial" / "O essencial" / "Das Wichtigste" box before the body. Each is one sentence of at most 160 characters, written natively in the article's language; together they answer the question of the title, so a reader who stops there leaves with the method. No figure without its source in the body, no teaser ("find out how…").
- **Checked by script**: `npm run check:content` fails on a phrase of the language's avoid list (`content/voice-avoid.json`, whole words, case and accents ignored), on a title or description over its length, and on an article whose key points are missing, fewer than 3, more than 5 or over 160 characters. Everything else is review against this guide. When review finds a new cliché, add it to both the JSON list and this guide.

## Français (fr)

**Address**: « vous », always. Never « tu », « toi », « te », « ta », « tes »: they are in the avoid list so that the check catches them. (The Play Store listing says « tu », as the app does; the site does not.)

**Register**: a club player at the bar after the round. « Prépa », « ligne », « sortir de la théorie », not « solution d'apprentissage ». French typography: non-breaking space before « : ; ? ! » and inside « ».

**Glossary**

| Term | Meaning | When to use it |
|---|---|---|
| prépa | the lines you prepared | the reader's own repertoire, informal: « votre prépa » |
| préparation | same, neutral | headings, where « prépa » sounds too casual |
| théorie | known opening moves | « toute votre théorie », « sortir de la théorie » |
| ligne | a sequence of moves | everyday word for a variation |
| variante | a branch of an opening | when the app's object is meant (« variantes entières ») |
| coup du livre | a known theory move | playing prepared moves: « vos coups du livre » |
| sortir de la théorie | leave known moves | where the opponent or the reader deviates |
| coup clé | where training starts | the app's term, with the same meaning |
| trou de mémoire | blanking on a move | the core situation: « au 9e coup, plus rien » |
| gaffe | a blunder | a bad move, informal |
| pièce en prise | a hanging piece | mistakes by theme |
| fourchette | a fork | mistakes by theme |
| clouage | a pin | tactics |
| transposition | reaching the same position by another order | the tree that merges lines |
| finale | endgame | « finale de tours » for mistakes by theme |
| cadence | time control | blitz, rapide, partie longue |
| blitz | 3 to 5 minute games | the game of last night |
| partie longue | classical game | tournament situations |
| pendule | chess clock | « brûler la pendule » when you think too long |
| zeitnot | time trouble | late in a game, sparingly |
| répertoire | the openings you play | keyword, everywhere |
| ouvertures d'échecs | chess openings | keyword, titles and hero |
| à l'aveugle | without seeing the engine | the blind analysis |
| moteur | the engine | Stockfish, when the name is already given |
| adversaire | the opponent | not « rival », not « ennemi » |

**Avoid**: "révolutionnaire", "révolutionner", "ultime", "boostez", "booster", "game changer", "incontournable", "n'attendez plus", "à portée de main", "de pointe", "innovant", "innovante", "sans effort", "en un clic", "tout-en-un", "niveau supérieur", "puissant", "puissante", "découvrez", "expérience utilisateur", "tu", "toi", "te", "ta", "tes".

**Before / after**

| Before | After |
|---|---|
| Tout pour retenir votre répertoire | De la prépa à l'échiquier |
| Caïssio fait rejouer à votre mémoire les variantes entières de votre répertoire, au moment où vous alliez les oublier, grâce à la répétition espacée FSRS. | L'adversaire entre dans votre ligne et, au 9e coup, plus rien. Caïssio vous fait rejouer vos variantes entières juste avant que la mémoire lâche, grâce à la répétition espacée FSRS. |
| Le lien est peut-être ancien, ou l'adresse mal saisie. | Coup illégal : ce lien est ancien, ou l'adresse est mal saisie. |

## English (en)

**Address**: "you". Contractions are fine ("you'll", "don't"). British spelling in running text (analyse, memorising, learnt), the usual English names of openings (Ruy Lopez, French Defense).

**Register**: a club player who has read the theory and lost to it anyway. Plain verbs, concrete moves, no hype.

**Glossary**

| Term | Meaning | When to use it |
|---|---|---|
| prep | the lines you prepared | the reader's own repertoire, informal: "your prep" |
| preparation | same, neutral | headings and the Pro feature names |
| theory | known opening moves | "all your theory" |
| line | a sequence of moves | everyday word for a variation |
| variation | a branch of an opening | the app's object ("whole variations") |
| book move | a known theory move | "your book moves" |
| out of book | past known moves | where the opponent or the reader deviates |
| key move | where training starts | the app's term |
| blank, go blank | forget the next move | the core situation: "by move 9 your mind goes blank" |
| drift out of | slowly leave your prep | the games section |
| blunder | a very bad move | mistakes, informal |
| hanging piece | an undefended piece left en prise | mistakes by theme |
| fork | one piece attacking two | mistakes by theme |
| pin | a piece that cannot move without loss | tactics |
| transposition | same position by another move order | the tree that merges lines |
| endgame | the last phase | "rook endgame" |
| time control | blitz, rapid, classical | when the pace matters |
| blitz | 3 to 5 minute games | "last night's blitz" |
| over the board | in a real game, often OTB | "remember them over the board" |
| burn the clock | spend time thinking | playing prep without thinking |
| time trouble | low on the clock | sparingly |
| repertoire | the openings you play | keyword, everywhere |
| chess openings | the opening phase, as searched | keyword, titles and hero |
| rating points | Elo, rating | who the app is for |
| engine | Stockfish, once named | analysis |

**Avoid**: "revolutionary", "revolutionize", "ultimate", "game changer", "game-changer", "supercharge", "boost your", "next level", "seamless", "seamlessly", "cutting-edge", "state-of-the-art", "effortless", "effortlessly", "powerful", "best-in-class", "world-class", "look no further", "unleash", "elevate", "unlock your potential".

**Before / after**

| Before | After |
|---|---|
| Everything you need to remember your repertoire | From your prep to the board |
| Caïssio has you replay the whole variations of your repertoire right before you would forget them, with FSRS spaced repetition. | Your opponent walks into your line, and by move 9 your mind goes blank. Caïssio has you replay whole variations right before they slip, with FSRS spaced repetition. |
| The link may be old, or the address mistyped. | Illegal move: this link is old, or the address was mistyped. |

## Español (es)

**Address**: « tú », neutral Spanish understood from Spain to Latin America: no « vosotros », no « vos », no regional slang. Opening names as Spanish players say them (la Española, la Siciliana Najdorf, el Gambito de Dama), algebraic notation with Spanish letters (C, A, T, D, R).

**Register**: un jugador de club que le habla a otro. Frases cortas, verbos concretos, nada de publicidad.

**Glossary**

| Term | Meaning | When to use it |
|---|---|---|
| preparación | the lines you prepared | the reader's own repertoire |
| teoría | known opening moves | « toda tu teoría » |
| línea | a sequence of moves | everyday word for a variation |
| variante | a branch of an opening | the app's object (« variantes enteras ») |
| jugada de libro | a known theory move | playing prepared moves |
| salir del libro, salir de la teoría | leave known moves | where someone deviates |
| jugada clave | where training starts | the app's term |
| quedarse en blanco | forget the next move | the core situation |
| laguna | a gap in what you know | « entrena esas lagunas » |
| desviarse | leave your prep | the games section |
| regalar una pieza | blunder a piece | mistakes, informal |
| pieza colgada | a hanging piece | mistakes by theme |
| ataque doble | a fork | mistakes by theme (« horquilla » is understood but less general) |
| clavada | a pin | tactics |
| transposición | same position by another order | the tree that merges lines |
| final | endgame | « final de torres » |
| ritmo de juego | time control | blitz, rápidas, clásicas |
| blitz | 3 to 5 minute games | « anoche, en blitz » |
| partidas rápidas | rapid games | time controls |
| gastar reloj | spend time thinking | playing prep without thinking |
| apuros de tiempo | time trouble | sparingly |
| repertorio | the openings you play | keyword, everywhere |
| aperturas de ajedrez | chess openings | keyword, titles and hero |
| subir de Elo | gain rating | who the app is for |
| motor | engine | Stockfish, once named |
| rival | the opponent | everyday word, « adversario » also fine |

**Avoid**: "revolucionario", "revolucionaria", "revolucionar", "herramienta definitiva", "app definitiva", "siguiente nivel", "potencia tu", "potente", "innovador", "innovadora", "sin esfuerzo", "de vanguardia", "a un clic", "experiencia única", "no esperes más", "descubre", "imprescindible", "game changer".

**Before / after**

| Before | After |
|---|---|
| Todo para recordar tu repertorio | De la preparación al tablero |
| Aprende tus aperturas de ajedrez y no las olvides nunca más | Aprende tus aperturas de ajedrez y no te quedes en blanco |
| Puede que el enlace sea antiguo o que la dirección esté mal escrita. | Jugada ilegal: este enlace es antiguo o la dirección está mal escrita. |

## Português do Brasil (pt-br)

**Address**: « você », Brazilian Portuguese (not European: « celular », « tela », « arquivo », « baixar »). Opening names as Brazilian players say them (a Ruy López, a Siciliana Najdorf, o Gambito da Dama), notation with Portuguese letters (C, B, T, D, R).

**Register**: um enxadrista de clube falando com outro. Frases curtas, linguagem do dia a dia, nada de propaganda.

**Glossary**

| Term | Meaning | When to use it |
|---|---|---|
| preparação | the lines you prepared | the reader's own repertoire |
| teoria | known opening moves | « toda a sua teoria » |
| linha | a sequence of moves | everyday word for a variation |
| variante | a branch of an opening | the app's object (« variantes inteiras ») |
| lance de teoria | a known theory move | playing prepared moves |
| sair da teoria | leave known moves | where someone deviates |
| lance-chave | where training starts | the app's term |
| dar branco | forget the next move | the core situation: « no lance 9, dá branco » |
| lacuna | a gap in what you know | « treine essas lacunas » |
| desviar | leave your prep | the games section |
| vacilo, entregar peça | a blunder | mistakes, informal |
| peça pendurada | a hanging piece | mistakes by theme |
| garfo | a fork | mistakes by theme |
| cravada | a pin | tactics |
| transposição | same position by another order | the tree that merges lines |
| final | endgame | « final de torres » |
| ritmo | time control | blitz, rápida, clássica |
| blitz | 3 to 5 minute games | « ontem à noite, no blitz » |
| partida rápida | rapid game | time controls |
| gastar relógio | spend time thinking | playing prep without thinking |
| apuro de tempo | time trouble | sparingly |
| repertório | the openings you play | keyword, everywhere |
| aberturas de xadrez | chess openings | keyword, titles and hero |
| subir de rating | gain rating | who the app is for |
| motor | engine | Stockfish, once named |
| enxadrista | chess player | the reader and the author |

**Avoid**: "revolucionário", "revolucionária", "revolucionar", "app definitivo", "ferramenta definitiva", "próximo nível", "turbine", "turbinar", "potencialize", "poderoso", "poderosa", "inovador", "inovadora", "sem esforço", "de ponta", "a um clique", "experiência única", "não perca tempo", "descubra", "imperdível", "game changer".

**Before / after**

| Before | After |
|---|---|
| Tudo para lembrar do seu repertório | Da preparação ao tabuleiro |
| Aprenda suas aberturas de xadrez e nunca mais as esqueça | Aprenda suas aberturas de xadrez e não dê branco na partida |
| O link pode ser antigo ou o endereço pode estar errado. | Lance ilegal: este link é antigo ou o endereço está errado. |

## Deutsch (de)

**Address**: « du », always, lower case (« du », « dein », « dir »), as German chess clubs and online chess speak. Never « Sie »; the check cannot tell « Sie » from « sie » (she, they), so review catches it. Opening names as German players say them (die Spanische Partie, Sizilianisch, das Damengambit, die Französische Verteidigung, das Londoner System), algebraic notation with German letters (K, D, T, L, S: 3.Sc3, Lb5, Dxd5). The app itself is in English, French, Spanish and Portuguese: German pages never suggest a German app, and every Play Store call to action carries the line that says so.

**Register**: ein Vereinsspieler, der mit einem anderen nach der Runde redet. Kurze Sätze, konkrete Züge, keine Werbesprache. German typography: quotation marks „…“, no space before « : ; ? ! », a thin space or none in « z. B. », numbers with a dot for thousands and a comma for decimals (1.250, 6,8 %). Anglicisms German players use are fine (Blitz, Engine, Rating), marketing anglicisms are not.

**Glossary**

| Term | Meaning | When to use it |
|---|---|---|
| Vorbereitung | the lines you prepared | the reader's own repertoire: « deine Vorbereitung » |
| Theorie | known opening moves | « deine ganze Theorie », « aus der Theorie fallen » |
| Abspiel | a sequence of moves in an opening | everyday word for a line: « im Hauptabspiel » |
| Variante | a branch of an opening | the app's object (« ganze Varianten ») |
| Buchzug | a known theory move | « deine Buchzüge » |
| raus aus dem Buch | past known moves | where the opponent or the reader deviates |
| Schlüsselzug | where training starts | the app's term |
| Blackout, Brett vor dem Kopf | blanking on a move | the core situation: « im 9. Zug ist alles weg » |
| Zugumstellung | same position by another move order | the tree that merges lines |
| Patzer | a blunder | mistakes, informal |
| einstellen | to blunder a piece away | « eine Figur einstellen » |
| hängende Figur | an undefended piece | mistakes by theme |
| Gabel | a fork | mistakes by theme |
| Fesselung | a pin | tactics |
| Endspiel | endgame | « Turmendspiel » |
| Bedenkzeit | time control | Blitz, Schnellschach, klassisch |
| Blitz | 3 to 5 minute games | « gestern Abend im Blitz » |
| Schnellschach | rapid games | time controls |
| Langpartie | classical game | tournament situations |
| Zeitnot | time trouble | sparingly |
| Uhr | the clock | « Zeit auf der Uhr verbrennen » |
| Repertoire | the openings you play | keyword, everywhere |
| Eröffnungsrepertoire | opening repertoire | keyword, home page and titles |
| Schacheröffnungen | chess openings | keyword, titles and hero |
| Engine | Stockfish, once named | analysis, « blind, ohne Engine » |
| Elo, DWZ | rating | who the app is for; DWZ only for German club play |
| Gegner | the opponent | everyday word |
| am Brett | in a real game | « am Brett parat haben » |

**Avoid**: "revolutionär", "revolutionäre", "revolutionieren", "ultimativ", "ultimative", "ultimativen", "game changer", "gamechanger", "nächstes level", "nächste level", "auf ein neues level", "mühelos", "innovativ", "innovative", "bahnbrechend", "bahnbrechende", "mit nur einem klick", "mit einem klick", "entdecke", "entdecken sie", "einzigartiges erlebnis", "worauf wartest du noch", "unverzichtbar", "leistungsstark", "leistungsstarke", "nutzererlebnis".

**Before / after**

| Before | After |
|---|---|
| Alles, um dein Repertoire zu behalten | Von der Vorbereitung ans Brett |
| Caïssio lässt dich die ganzen Varianten deines Repertoires wiederholen, kurz bevor du sie vergessen würdest, dank FSRS-Spaced-Repetition. | Dein Gegner läuft in deine Vorbereitung, und im 9. Zug ist alles weg. Caïssio lässt dich ganze Varianten nachspielen, kurz bevor sie dir entgleiten, mit Spaced Repetition nach FSRS. |
| Der Link ist vielleicht veraltet oder die Adresse falsch eingegeben. | Unmöglicher Zug: Dieser Link ist veraltet oder die Adresse falsch eingegeben. |
