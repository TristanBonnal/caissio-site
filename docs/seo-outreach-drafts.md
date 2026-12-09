# Textes de diffusion — décembre 2026

Brouillons prêts à copier pour la section 4.1 et la feuille de route (section 7) de [l'audit SEO](seo-audit-2026-12-09.md). Chaque texte part avec ton compte ; relis-le et mets-le à ta voix avant de publier.

**Avant de publier quoi que ce soit qui renvoie vers l'app** : au 9 décembre 2026, la fiche `https://play.google.com/store/apps/details?id=fr.tristan.caissio` répond 404 : la première release de production (1.0.13) est en examen chez Google depuis le 7/12, après un refus le 6/12 pour la politique sur les abonnements. Les textes de la partie A (l'étude) peuvent partir tout de suite : ils renvoient vers le site. Ceux de la partie B (l'app) attendent une fiche en ligne.

Règles communes :
- Un lien par texte, vers la page la plus utile au lecteur, pas vers l'accueil.
- Toujours dire qu'on est l'auteur. Pas de faux compte, pas de vote demandé.
- Respecter les règles de chaque communauté (Reddit : relire les règles du sub avant ; la plupart limitent l'autopromotion).
- Après chaque profil créé (Reddit, lichess, AlternativeTo, Product Hunt…), noter son URL : elle ira dans le `sameAs` de l'Organization du site.

Liens de l'étude :
- FR `https://caissio.app/blog/a-quel-coup-sort-on-de-la-theorie/`
- EN `https://caissio.app/en/blog/when-do-chess-players-leave-opening-theory/`
- ES `https://caissio.app/es/blog/cuando-se-sale-de-la-teoria-en-ajedrez/`
- PT-BR `https://caissio.app/pt-br/blog/quando-se-sai-da-teoria-no-xadrez/`
- DE `https://caissio.app/de/blog/wann-verlaesst-man-die-eroeffnungstheorie/`

Chiffres (fichier `content/data/opening-depth-2026-11.json`) : 95,1 M de parties lichess lues (novembre 2026), 57,7 M gardées (blitz, rapide, classique, classées), échantillon de 5,2 M. Le « livre » : 45 859 positions jouées au moins 50 fois par des joueurs à 2200+ (1,58 M de parties). Médiane du coup de sortie : 3 sous 1000, 4 de 1000 à 1999, 5 à 2000-2199, 6 à 2200+. Score de celui qui sort le premier, à niveau égal : 47,4 % sous 1000 → 48,9 % à 2200+. Sicilienne : 17,6 % des parties à 2200+.

---

## A. L'étude « À quel coup sort-on de la théorie ? »

### A1. r/chess (EN) — post « OC » avec le graphique

Joindre une capture du graphique « Move where games leave the book, by rating ». Flair : *OC* ou *Strategy*, selon ce que le sub propose.

**Title**: I followed 5.2 million lichess games move by move: at most levels, half of all games are out of theory by move 4

**Body**:

> Last month I wanted to know whether leaving your prep on move 4 is normal or a sign you studied the wrong lines. So I took every rated lichess game from November 2026 (CC0 database) and counted.
>
> "Theory" here = positions that 2200+ players reached at least 50 times that month (45,859 positions). A game leaves it on the first move that lands outside that set.
>
> What came out:
>
> - Median move where games leave theory: move 3 under 1000, move 4 from 1000 to 1999, move 6 at 2200+. Blitz and rapid follow the same curve.
> - Between players of the same level (≤100 points apart), whoever leaves theory first scores slightly under 50%: 47.4% under 1000, 48.9% at 2200+. The gap is real (huge samples) but small, and it's a correlation: a move out of book is often just a weaker move.
> - The Sicilian goes from ~5% of games at 1000–1199 to 17.6% at 2200+. Below 1600 the most common "opening" is the Queen's Pawn Game.
>
> Full write-up with methods, confidence intervals and downloadable tables (CC BY 4.0): https://caissio.app/en/blog/when-do-chess-players-leave-opening-theory/
>
> The script is open source if you want to rerun it on another month. Happy to answer questions on the method.
>
> (Disclosure: I make a chess opening trainer app; the study is on its site, but nothing in it depends on the app.)

### A2. Forum lichess — « General Chess Discussion » (EN)

**Subject**: When do games leave opening theory? Numbers from the November 2026 lichess database

> I ran the lichess open database for November 2026 through a script: 57.7 million rated blitz/rapid/classical games, 5.2 million followed move by move.
>
> Defining "theory" as what 2200+ lichess players play (positions reached 50+ times that month), half of all games leave it by move 3 under 1000, move 4 between 1000 and 1999, and move 6 at 2200+. At equal level, the player who leaves first scores 47–49%, depending on the band.
>
> Charts, method and the per-band tables: https://caissio.app/en/blog/when-do-chess-players-leave-opening-theory/
>
> Thanks to lichess for publishing the database under CC0; none of this would be possible otherwise. I'll redo it each year on a newer month. If you think the "book" definition should be different, tell me: the threshold is a parameter.

### A3. Blog communautaire lichess (EN)

Tout compte lichess peut publier un blog (lichess.org/@/<toi>/blog). Version longue : reprendre l'article anglais en entier, avec les graphiques en images. Ajouter en tête :

> *This post is also published, with interactive charts and downloadable tables, at https://caissio.app/en/blog/when-do-chess-players-leave-opening-theory/*

Un blog bien reçu peut être mis en avant par lichess ; c'est le meilleur lien possible pour le site.

### A4. Pitch presse (FR) — Europe Échecs, blogs d'échecs francophones

**Objet** : Étude : à quel coup les parties d'échecs sortent-elles de la théorie ? (57 M de parties lichess)

> Bonjour,
>
> J'ai analysé toutes les parties classées de lichess de novembre 2026 (base ouverte CC0) : 57,7 millions de parties, dont 5,2 millions suivies coup par coup, pour répondre à une question que se posent beaucoup de joueurs de club : à quel coup sort-on de la théorie, et celui qui en sort le premier le paie-t-il ?
>
> Quelques résultats :
> - la moitié des parties quitte la théorie au 3e coup sous 1000 Elo lichess, au 4e de 1000 à 1999, au 6e à partir de 2200 ;
> - à niveau égal, celui qui sort le premier marque un peu moins de 50 % (47,4 % sous 1000, 48,9 % à 2200+) ;
> - la Sicilienne passe d'environ 5 % des parties vers 1000-1200 à 17,6 % à 2200+.
>
> L'étude complète, avec la méthode, les intervalles de confiance et les tableaux téléchargeables (CC BY 4.0) : https://caissio.app/blog/a-quel-coup-sort-on-de-la-theorie/
>
> Les données et le script sont libres : vous pouvez reprendre les graphiques en citant la source. Je peux aussi fournir des chiffres pour une cadence ou une tranche de niveau précise.
>
> Bien à vous,
> Tristan Bonnal — caissio.app

### A5. Pitch presse (EN) — ChessBase news, Chess.com news, chess newsletters

**Subject**: Data: half of all lichess games leave opening theory by move 4 (57M games)

> Hello,
>
> I analysed every rated lichess game from November 2026 (CC0 open database): 57.7 million games, 5.2 million of them followed move by move, to answer a club player's question: on which move do games leave theory, and does the player who leaves first pay for it?
>
> - Half of all games are out of book by move 3 under 1000, move 4 from 1000 to 1999, move 6 at 2200+.
> - At equal level, whoever leaves first scores 47.4% (under 1000) to 48.9% (2200+).
> - The Sicilian grows from about 5% of games at 1000–1199 to 17.6% at 2200+.
>
> Full study, method and downloadable tables (CC BY 4.0): https://caissio.app/en/blog/when-do-chess-players-leave-opening-theory/
>
> Charts may be reused with a link to the source. I can also pull figures for a specific rating band or time control.
>
> Best regards,
> Tristan Bonnal — caissio.app

### A6. Autres langues (une phrase d'accroche + lien)

- ES (r/ajedrez, foros) : « Seguí 5,2 millones de partidas de lichess jugada a jugada: en la mayoría de niveles, la mitad de las partidas sale de la teoría antes de la jugada 5. » + lien ES.
- PT-BR (r/xadrez, grupos) : « Acompanhei 5,2 milhões de partidas do lichess lance a lance: na maioria dos níveis, metade das partidas sai da teoria antes do lance 5. » + lien PT-BR.
- DE (r/schach, Schachfeld-Foren) : « Ich habe 5,2 Millionen lichess-Partien Zug für Zug verfolgt: Auf den meisten Spielstärken verlässt die Hälfte aller Partien die Theorie vor dem 5. Zug. » + lien DE.

---

## B. L'app (une fois la fiche Play en ligne)

Faits à respecter (dépôt de l'app, `docs/store-listing.md`) : Android ; gratuit sans compte, sans publicité, hors ligne ; 100 coups appris et 100 révisés par jour en gratuit ; Caïssio Pro (abonnement) lève ces limites et ouvre les modes avancés. Ne jamais écrire « gratuit » sans « limite quotidienne » à côté sur les annuaires : les utilisateurs notent mal les apps qui se disent gratuites et ne le sont qu'en partie.

### B1. AlternativeTo

- **Name**: Caïssio
- **Website**: https://caissio.app/en/
- **License / pricing**: Freemium, proprietary
- **Platforms**: Android
- **Alternative to**: Chessable, Listudy, Chessbook, ChessTempo opening training (ajouter ceux qui existent sur AlternativeTo)
- **Tags**: chess, chess-openings, spaced-repetition, flashcards, lichess, offline
- **Short description** (≤ 140 car.): Chess opening trainer that replays whole variations with FSRS spaced repetition. Free daily training, no account, works offline.
- **Description**:

> Caïssio trains your opening repertoire the way you meet it in games: you replay whole variations, move by move, and FSRS spaced repetition decides each day which lines you're about to forget.
>
> - Import your repertoire from PGN or lichess studies, or start from 12 ready-made repertoires.
> - Your lichess and chess.com games are synced: the moves you played from your prep count as reviews, and the ones you forgot come back first.
> - Explorer and Stockfish, offline.
>
> Free: 100 moves learned and 100 reviewed per day, no account, no ads. Caïssio Pro lifts the limits and adds hard-move training, match preparation and stats.
>
> Not affiliated with lichess or chess.com.

### B2. Product Hunt

À lancer un mardi ou mercredi, 00:01 heure du Pacifique (09:01 à Paris). Prévoir 4 à 6 captures de la fiche Play.

- **Name**: Caïssio
- **Tagline** (≤ 60 car.): Remember your chess openings when the game starts
- **Description** (≤ 260 car.): A chess opening trainer for Android. Replay whole variations, let FSRS spaced repetition pick what to review, and see your own lichess and chess.com games count as reviews. Free daily training, no account, no ads.
- **Topics**: Android, Education, Games
- **Premier commentaire (maker)**:

> Hi Product Hunt! I play club chess, and my problem was never learning openings: it was forgetting them. The opponent walks into my line, and on move 9 I have nothing.
>
> Flashcards of single positions didn't fix it, so I built Caïssio: you replay entire variations like in a game, and FSRS (the spaced-repetition algorithm Anki adopted) schedules each line just before you'd forget it. Your real games count too: if you played the prepared move, that's a review; if you didn't, the line comes back first.
>
> It's free up to 100 moves learned and 100 reviewed a day, no account, no ads, offline. Pro lifts the limits.
>
> One thing I learned along the way: half of all lichess games leave theory by move 4. I wrote that up too: https://caissio.app/en/blog/when-do-chess-players-leave-opening-theory/
>
> I'd love feedback from anyone who has tried Chessable or Anki for openings.

### B3. Reddit, post « I built » (EN)

Seulement dans les subs qui l'autorisent (r/chess le limite ; vérifier r/chessbeginners, r/androidapps, et le fil d'autopromotion hebdomadaire de r/chess s'il existe). Un post par sub, espacés d'une semaine.

**Title**: I built a free Android app to stop forgetting my openings on move 9 — FSRS spaced repetition over whole variations

> I kept forgetting my prep in games, so I built an opening trainer around one idea: replay whole variations, not isolated positions, and let a spaced-repetition algorithm (FSRS) pick which lines to review each day.
>
> What it does:
> - import a repertoire from PGN or a lichess study, or pick one of 12 ready-made ones;
> - sync your lichess/chess.com games: moves you played from prep count as reviews, the ones you forgot come back first;
> - explorer and Stockfish, offline.
>
> Free for 100 moves learned + 100 reviewed per day, no account, no ads. There's a Pro tier that removes the limits.
>
> Play Store: <lien>. Feedback very welcome, especially from people who use Chessable or Anki for openings.

### B4. Forum FFE, forums de clubs (FR)

> Bonjour à tous,
>
> Je joue en club et je développe Caïssio, une appli Android pour retenir son répertoire d'ouvertures. On rejoue des variantes entières, comme en partie, et l'algorithme de répétition espacée FSRS choisit chaque jour les lignes que vous êtes sur le point d'oublier. Vos parties lichess et chess.com comptent aussi : le coup prévu joué en partie vaut une révision, le coup oublié revient en premier.
>
> Gratuit jusqu'à 100 coups appris et 100 révisés par jour, sans compte ni publicité, hors ligne. Une offre Pro lève ces limites.
>
> Pour les entraîneurs : les 12 répertoires prêts à jouer et les pages d'ouvertures du site (https://caissio.app/ouvertures/) peuvent servir de support de cours.
>
> Vos retours m'intéressent, surtout sur les cadences longues.

---

## C. Pas pour l'instant

- **F-Droid** : impossible tant que le dépôt de l'app est privé (F-Droid compile depuis les sources publiques) et que Pro passe par Google Play Billing (dépendance non libre). À revoir si l'app devient publique avec une version sans facturation.
- **Lien depuis le dépôt de l'app** : même raison, le dépôt est privé. Le dépôt du site, lui, est public : vérifier que sa description GitHub pointe vers https://caissio.app.
