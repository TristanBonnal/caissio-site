# Design

## Context

Feature sections are driven by `app/utils/siteContent.ts` (`features`: id, visual, Pro bullet indexes) and their copy by `features.items.<id>` in the four locale files; the comparison by `comparisonRows` and `pricing.rows.<id>`; the FAQ by `faq.items` (also used for the FAQ structured data). `scripts/voice.test.mjs` checks the copy against the voice guide. In the app, the rule is: synced lichess and chess.com games (correspondence excluded) rate in the schedule the moves of cards already learnt and last reviewed before the game: Good for a repertoire move found, Again for a move where the user left the repertoire. Sync and this rating are free; only the "moves forgotten in games" training mode is Pro.

## Goals / Non-Goals

**Goals:**
- State the games-feed-the-schedule rule exactly as the app applies it, without overselling: no "never review again", no number of reviews saved.
- Keep each section within the spec's limit (3 sentences or 4 bullets).

**Non-Goals:**
- Rewriting other sections; the audit found them right.

## Decisions

### D1. A section of its own, second in the list
Placed right after "Daily training" (kicker "Vos parties comptent", "Your games count"), because it changes how the daily session feels: the visitor reads "every day, the moves you were about to forget" and at once "and the moves you played in your games are already done". Visual: a new icon card in `FeatureIllustration` (a synced blitz Caro-Kann: three moves ticked "Reviewed", the deviation 4...♞d7 marked "To train"), since no app screen shows this and the spec forbids fake screens.
- Rejected: one more bullet in "Daily training" or "Your games", which the maintainer declined as too discreet; and a hero or trust strip mention, kept for later if the section works.

French draft (the other languages are written natively from it, per the voice guide):
- Title: « Vos parties révisent aussi »
- Text: « Vous avez joué votre Caro-Kann en blitz hier soir ? Synchronisez vos parties lichess et chess.com : chaque coup de votre répertoire trouvé en partie compte comme révisé et ne revient pas plus tôt que prévu. Le coup où vous êtes sorti de votre ligne, lui, revient dès la prochaine séance. »
- Bullets: « Coups trouvés en partie comptés comme révisés » · « Écarts à votre répertoire remis à l'entraînement » · « Inclus dans la version gratuite »

### D2. Comparison and FAQ
A row `gamesSchedule` ("Vos parties comptent comme révisions"), included in both columns, placed after "Synchronisation et analyse des parties". FAQ item after the PGN question: « Mes parties comptent-elles pour mes révisions ? » → « Oui, et gratuitement. Les coups de votre répertoire joués dans vos parties lichess et chess.com synchronisées (hors parties par correspondance) comptent comme révisions pour les lignes déjà apprises : un coup trouvé est validé, un écart revient à l'entraînement. »

### D3. The other corrections
- Themes: title « 16 thèmes, doux ou en verre dépoli », after the app's group names (« Douceur », « Verre dépoli »; Soft and Frosted glass in English), text naming 9 soft themes and 7 frosted-glass themes with translucent cards, each light or dark; the trust strip and comparison already say 4 and 16.
- Your games: the first bullet becomes « Parties lichess et chess.com synchronisées, ou de tournoi saisies coup par coup, en PGN ou par lien » and the second ends « partie par partie ou par tournoi » (events); still 4 bullets.
- Learning: a fourth bullet for the progressive help (« Si vous le voulez, la note d'un coup s'affiche avant de le jouer, ses 4 premiers jours »); the text is left as it is.
- Clean-up: `weak` removed from the import map, `ScreenName` and the four folders.
- Rejected: reusing `weak.png` (errors by theme) to illustrate the new section, which would show a Pro screen for a free feature.

## Risks / Trade-offs

- [Copy promising more than the rule ("your games replace your reviews")] → Wording limited to "counts as reviewed" and "comes back", and checked against the app's two specs before merge.
- [Page longer by one section] → One section of the same size as the others; the scroll animations and the budget check cover it.
