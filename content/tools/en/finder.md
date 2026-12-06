---
title: "Opening name finder: name any chess opening"
description: "Paste moves, a PGN or a FEN: get the opening's name and ECO code from the lichess opening list, the position, and the matching opening page."
name: "Opening name finder"
summary: "Paste moves, a PGN or a FEN to get the opening's name, its ECO code and the position the line reaches."
date: "2026-12-06"
faq:
  - q: "What is an ECO code?"
    a: "A letter and two digits, from A00 to E99, that the Encyclopaedia of Chess Openings gives to each opening family. B12 is the Advance Caro-Kann, C60 the Ruy Lopez. Databases and game sites use them to group games, so the code helps you find more games in the same line."
  - q: "Why does my game get a shorter name than I expected?"
    a: "The finder names the last position of your line that has a name in the list. Once your game leaves known theory, the name stays that of the last named position. If your opponent left the book on move 5, that's where the name stops."
  - q: "Does it recognise a transposition?"
    a: "Yes. Names belong to positions, not to move orders, so a line that reaches the Queen's Gambit Declined by 1.Nf3 d5 2.c4 e6 3.d4 gets the same name as one that started 1.d4."
  - q: "Is what I paste sent anywhere?"
    a: "No. The list of openings is downloaded once, then your moves are read and looked up in your browser. Nothing you type leaves your device."
---

## Where the names come from

The names and codes come from the opening list that lichess publishes under a free licence (CC0), the same list the Caïssio app uses. It holds about 3,900 named positions, each one with its ECO code and its usual English name. When Caïssio translates a name, as it does for the lines of its ready-made repertoires, you see the name in your language too.

A name belongs to a position, not to a sequence of moves. The finder replays your line move by move and keeps the last position that has a name. That's why a transposition gets the right name, and why a long game gets the name of the point where it left the list.

## What you can paste

- **Moves**: "1.e4 c6 2.d4 d5 3.e5", with or without move numbers. The finder reads piece letters in English first; on the French, Spanish and Portuguese pages, it reads that language's letters first.
- **A PGN**: copy it from lichess, chess.com or your database. Tags, comments, variations and symbols such as "!?" are skipped, and only the main line is read.
- **A FEN**: a single position. The finder names it if it's in the list, without needing the moves that led there.

If a move can't be played, the finder says which one, by its number and the side to move, and leaves your text as you typed it so you can fix it.

## From the name to the line

Naming the opening is the first step of analysing a game: once you know where you left your preparation, you know which line to look up. Our guide on [how to analyse your chess games](/en/blog/how-to-analyze-your-chess-games/) covers what comes next.

When your line belongs to one of Caïssio's twelve ready-made repertoires, the finder links to its opening page: the plans, the key positions and the mistake players make most often there. That's usually the quickest way to understand why the line went wrong on move 12.
