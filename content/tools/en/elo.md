---
title: "FIDE rating calculator: Elo change and performance"
description: "Enter your rating, your K factor and your games: get each game's expected score, your rating change and your performance, by FIDE's own tables."
name: "Elo calculator"
summary: "Enter your rating, your K factor and your results to get your rating change and your performance, by the FIDE tables."
date: "2026-12-06"
faq:
  - q: "Why doesn't my result match another Elo calculator?"
    a: "Many calculators use the logistic formula, 1 / (1 + 10^(-D/400)). FIDE uses its own table of expected scores, rounded to the hundredth, and rounds the change once per rating period. The gap is small, but this calculator gives FIDE's numbers."
  - q: "Can I use it for my lichess or chess.com rating?"
    a: "Not really. lichess uses Glicko-2 and chess.com a Glicko variant, where the change also depends on how sure the system is of your rating. This calculator follows the FIDE regulations only."
  - q: "Which K factor should I pick?"
    a: "K = 40 until you have completed 30 rated games, and until the end of the year you turn 18 while you're under 2300. K = 20 under 2400. K = 10 once your published rating has reached 2400, for good. The \"Find my K\" button applies these rules for you."
  - q: "What does the performance tell me?"
    a: "The rating at which your score would be exactly the expected one: the opponents' average plus the difference matching your percentage. Over a single tournament it swings a lot; it's a snapshot, not a rating."
---

## The FIDE method, step by step

This FIDE rating calculator follows FIDE's Rating Regulations effective from 1 March 2024, with the amendment that applies from 1 October 2025. It uses the regulations' own tables, not an approximate formula.

1. **Expected score.** For each game, the rating difference between you and your opponent gives your expected score, read from table 8.1.2: 0.50 between equals, 0.64 for a player 100 points above, 0.76 at 200 points.
2. **The 400-point rule.** For a player rated under 2650, a difference of more than 400 points counts as 400. Since October 2025, players rated 2650 or more use the real difference.
3. **Change per game.** Your score (1, ½ or 0) minus your expected score, so +0.36 for a win against a player 100 points below you.
4. **K factor.** The sum of these differences is multiplied by K: 40, 20 or 10, by your situation. If K times the number of games would pass 700, K becomes the largest whole number that keeps it within 700.
5. **Rounding.** The total change is rounded once, to the nearest whole number, with 0.5 rounded away from zero.

A win against an equal opponent at K = 20: 1 − 0.50 = 0.50, times 20, so +10.

## Performance rating

Your performance is the average rating of your opponents plus the difference that table 8.1.1 gives for your percentage score. Three games against 1800-rated players for 1½ points: 50%, a difference of 0, a performance of 1800. Scoring 75% adds 193 points.

## What the calculator doesn't do

It doesn't calculate rapid or blitz ratings, which have their own regulations, or a first rating, which uses different rules. Opponents must be rated, from 1400, FIDE's lowest rating, to 3000.

The FIDE regulations change from time to time. This page names the edition it follows, and we check for a new one every year.
