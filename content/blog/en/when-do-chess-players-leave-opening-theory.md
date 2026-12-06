---
title: "When do chess players leave opening theory?"
description: "5.2 million lichess games from November 2026: the move where games leave theory at each rating, and how the player who leaves first scores."
date: "2026-12-06"
takeaways:
  - "Half of all games leave the theory strong players play by move 3 under 1000, move 4 from 1000 to 1999, and move 6 at 2200 and above."
  - "Between players of the same level, whoever leaves theory first scores under 50 % in every band: from 47.4 % under 1000 to 48.9 % at 2200+."
  - "The gap is small and says nothing about causes: leaving early goes with a slightly lower score, without showing that it causes it."
  - "The Sicilian grows from 5 % of games at 1000-1199 to 17.6 % at 2200 and above; the Queen's Pawn Game leads below 1600."
translationKey: "study-opening-depth"
study: "opening-depth-2026-11"
---

Last night's blitz: on move 4 your opponent plays something you've never seen. You're out of your prep and the clock is running. Is it normal to leave theory that early? And does the player who leaves it first pay for it?

Rather than guess, we counted. We took every rated lichess game from November 2026, kept :study-value{of="counts.kept.total"} blitz, rapid and classical games, and followed a sample of :study-value{of="counts.sampled.total"} of them move by move. Three questions:

- on which move do games leave theory, by rating and time control?
- does the player who leaves theory first score worse against an opponent of the same level?
- which openings are played at each level, and how do they score?

Here "theory" has a precise meaning: the positions that strong lichess players (2200 and above) reach in at least :study-value{of="definitions.book.threshold"} games that month. We call it "the book". A game leaves it on the first move that leads to a position outside the book. The details are in the [methods](#methods).

## Theory ends early, even for strong players

Under 1000, half of all games are out of book by move :study-value{of="leaving.all.0.median"}. From 1000 to 1999, it's move :study-value{of="leaving.all.4.median"}. The median only moves to move :study-value{of="leaving.all.6.median"} at 2000, and reaches move :study-value{of="leaving.all.7.median"} at 2200 and above.

::study-chart{chart="leaving" title="Move where games leave the book, by rating" alt="The median move where games leave the book rises with rating, from move 3 under 1000 to move 6 at 2200 and above, in blitz as in rapid."}
::

Blitz and rapid follow almost the same curve. Classical is too rare on lichess to read everywhere: under 1000 and at 2200 and above, the sample has too few classical games. Past move 20, hardly anyone is still in book: :study-value{of="leaving.all.7.stillInBook" format="percent"} of games at 2200 and above.

So the game that "leaves theory on move 4" is nothing unusual. It's the typical game at most levels. What changes as you climb is staying two or three moves longer in the lines strong players choose.

## The player who leaves first scores a little less

Here we keep only games between players of the same level, at most 100 points apart. The player who makes the first move out of book scores, on average, :study-value{of="leaverScore.all.0.score" format="percent"} under 1000 and :study-value{of="leaverScore.all.7.score" format="percent"} at 2200 and above. A win counts one point and a draw half a point.

::study-chart{chart="leaverScore" title="Score of the player who leaves the book first, same level" alt="In every band, the player who leaves the book first scores a little under 50 %, from 47.4 % under 1000 to 48.9 % at 2200 and above."}
::

The intervals are narrow, because the games number in the hundreds of thousands. So the gap is real, but small: one to three points of score out of a hundred. In rapid it's a little wider at lower levels, with :study-value{of="leaverScore.rapid.1.score" format="percent"} at 1000-1199.

Don't read this chart backwards. It doesn't say that leaving theory loses games. A move out of book is often a weaker move, and that move, not the deviation itself, may be what costs points. A prepared surprise leaves the book too. The clock, fatigue and the opponent's prep all play a part. These figures show a correlation, not a cause.

## The openings of each level

Below 1600, the most played family is the Queen's Pawn Game, the 1.d4 openings that don't fit any more specific name. It covers :study-value{of="openings.0.top.0.share" format="percent"} of games under 1000. Then the Sicilian takes over and never lets go: :study-value{of="openings.1.top.5.share" format="percent"} of games at 1000-1199, :study-value{of="openings.7.top.0.share" format="percent"} at 2200 and above.

::study-chart{chart="openings" title="Most played openings, lowest and highest level" alt="Under 1000 the Queen's Pawn Game is the most played family; at 2200 and above the Sicilian makes up 17.6 % of games, far ahead of the rest."}
::

The loosely named starts (King's Pawn Game, Queen's Pawn Game) fade as ratings rise, and the classical defences take their place: Sicilian, French, Caro-Kann. The English Opening enters the top of the table from 1800, and White scores :study-value{of="openings.7.top.3.whiteScore" format="percent"} with it at 2200 and above.

## What it means for your prep

If most games leave theory before move 5, fifteen moves of prep in a single line rarely pay off. You're better off knowing the first five or six moves of your openings against the replies you actually meet, and understanding the plan that follows. That's the method of our guide on [how to learn a chess opening](/en/blog/how-to-learn-a-chess-opening/), and every [opening page](/en/openings/) starts from the first moves.

The move where you left your prep is still the most useful thing to note after a game. The guide on [how to analyse your games](/en/blog/how-to-analyze-your-chess-games/) shows how to turn it into the next line to learn.

## Methods

**Data.** The [lichess open database](https://database.lichess.org/) (CC0 licence), file of rated games for November 2026: :study-value{of="counts.gamesRead"} games, read in a single pass without storing them.

**Games kept.** Rated blitz, rapid and classical games, by the time control lichess writes in the `Event` header, with both ratings known, a normal result (win, loss or draw, abandoned games excluded) and at least 10 moves. That leaves :study-value{of="counts.kept.total"}.

**Sample.** One game in :study-value{of="definitions.sampleEvery"}, picked by a hash of its lichess id, so the same games on every run: :study-value{of="counts.sampled.total"} games.

**The book.** The positions reached in at least :study-value{of="definitions.book.threshold"} games that month between two players rated 2200 or more, all time controls together, within their first 40 plies. It is built on the whole month, :study-value{of="counts.bookGames"} games, and holds :study-value{of="counts.bookPositions"} positions. A position ignores move counters, so a transposition lands back in the book.

**Leaving the book.** The first move that leads to a position outside the book. The player who makes that move "leaves first". A game that later transposes back into the book has still left it on that move.

**Level.** The band is that of the average of both lichess ratings, in bands of 200 points, from "under 1000" to "2200 and above". "Same level" means at most 100 points apart. Lichess ratings are not FIDE ratings.

**Openings.** Each game takes the family name (the part before the colon) of the last named position it reaches within its first 20 moves, from the lichess openings list (CC0).

**Statistics.** For the leaving move, the median and quartiles. For the score, the mean of points with a 95 % confidence interval (Wilson method). A cell with fewer than 2,000 games isn't published and reads "too few games".

**Sensitivity.** With a book at 25 games instead of 50, the median at 2200 and above stays at move :study-value{of="sensitivity.25.leavingMedian.7.median"}. With a book at 100 games, it moves to move :study-value{of="sensitivity.100.leavingMedian.7.median"}, and the score of the player who leaves first to :study-value{of="sensitivity.100.leaverScore.7.score" format="percent"}. The conclusions hold: medians move by one move at most, scores by a few tenths.

**Limits.** One month, on one site, where blitz dominates. The book is what strong lichess players play, not book theory or engine theory. The score of the player who leaves first mixes weak moves with deliberate surprises. And these figures describe correlations, not causes.

**Reproduce.** The script is in the [site's repository](https://github.com/TristanBonnal/caissio-site): `npm run study:opening-depth -- 2026-11` rebuilds the aggregates file every figure on this page comes from. The tables can be downloaded below, under the CC BY 4.0 licence. The study will be redone every year on a newer month, at the same address.
