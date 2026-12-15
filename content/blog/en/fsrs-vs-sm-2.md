---
title: "FSRS vs SM-2: spaced repetition for chess openings"
description: "SM-2 dates from 1987; FSRS learns from your reviews. What the public benchmark on 10,000 Anki users shows, and what it means for your chess openings."
date: "2026-12-03"
takeaways:
  - "SM-2 spaces reviews with a fixed rule, the same for every learner, unchanged since 1987."
  - "FSRS models your memory: for each move it estimates the probability that you still recall it, and adapts to your answers."
  - "On the public benchmark of Anki reviews, FSRS predicts recall better than SM-2 for nearly every user."
  - "Those data come from Anki cards, not chess moves, so Caïssio also tests FSRS-6 on simulated repertoires."
  - "For a repertoire of hundreds of moves, FSRS has you review what you are about to forget, not what the calendar says."
translationKey: "fsrs-vs-sm-2"
---

Remembering an opening repertoire means remembering hundreds of moves, most of which you only need once every three months. Spaced repetition solves this: you review a move just before you would forget it, not too early (wasted time) and not too late (lost move). The whole question is *when* that "just before" comes. Two algorithms answer it very differently: SM-2, the classic, and FSRS, the newcomer.

## SM-2: a fixed rule since 1987

SM-2 was designed by Piotr Woźniak for SuperMemo in 1987 ([original description](https://super-memory.com/english/ol/sm2.htm)). Its logic fits in a few lines:

- the first review comes after 1 day, the second after 6 days;
- after that, each interval is the previous one multiplied by an "ease factor" that starts at 2.5;
- the factor drops when you struggle (never below 1.3), and the interval starts over when you fail.

It is simple and robust, which explains its long life: Anki used it by default for years. But the rule is the same for everyone. SM-2 does not know whether *you* forget quickly or slowly, and it never says how likely you are to recall a move today: it sets a date, not a probability.

## FSRS: a model of your memory

FSRS (*Free Spaced Repetition Scheduler*) starts from a model of memory with three variables, defined by its authors as follows ([ABC of FSRS](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/ABC-of-FSRS)):

- **retrievability**: the probability of recalling the information at a given moment;
- **stability**: the time, in days, for that probability to fall from 100% to 90%;
- **difficulty**: how hard it is to increase stability with each review.

You pick a **desired retention**, say 90%, and FSRS schedules each review for the moment your probability of recall falls to that level. Its 21 parameters (in FSRS-6) can then be fitted to your own history: the algorithm learns how you forget.

## What the public benchmark measures

The Open Spaced Repetition team publishes an [open benchmark](https://github.com/open-spaced-repetition/srs-benchmark): each algorithm must predict, review by review, whether the user will remember, on the real histories of 9,999 Anki users (nearly 350 million reviews evaluated). Three measures:

- **log loss**: the gap between the predicted probability and the actual outcome (lower is better);
- **RMSE (bins)**: calibration error, i.e. whether "90% predicted" really means 90% recalled (lower is better);
- **AUC**: how well it separates the moves you will recall from those you will forget (higher is better, 0.5 is chance).

| Algorithm | Log loss | RMSE (bins) | AUC |
|---|---|---|---|
| FSRS-6, parameters fitted to each user | 0.346 | 0.065 | 0.703 |
| FSRS-6, default parameters | 0.366 | 0.092 | 0.694 |
| SM-2 | 0.653 | 0.170 | 0.590 |

<p class="caption">Means over the 9,999 users, computed by us from the result files published by the benchmark (<code>FSRS-6-short</code>, <code>FSRS-6-default-short</code>, <code>SM2-short</code>), retrieved on 3 December 2026. The fitted FSRS-6 row matches the benchmark README exactly.</p>

On the same data, fitted FSRS-6 predicts better than SM-2 (lower log loss) for **99.6%** of users. Even with its default parameters, without learning anything about you, FSRS-6 does better for **95.7%** of them. The 99.6% figure matches the one published by [Expertium](https://expertium.github.io/Benchmark.html), a contributor to the project.

### The limits of the comparison

SM-2 was not designed to predict a probability. The benchmark adds an interval-to-probability converter on top of it, and its authors acknowledge that no comparison between FSRS and SM-2 is perfectly fair. What the benchmark measures is the quality of the prediction; the time saved on reviews is another question. The FSRS wiki states "20–30% fewer reviews for the same retention", but adds that the figure comes from very old simulations and should be taken with a grain of salt.

## And for chess openings?

These data come from Anki cards (vocabulary, medicine, languages), not chess moves. A repertoire has its own quirks: moves chain into variations, some lines come up in your games, others never do. That is why Caïssio uses FSRS-6 and tests it on simulated repertoires: 60 lines, about 300 positions, 20 virtual learners over a year.

These simulations show the price of each point of retention. When whole variations are replayed:

| Desired retention | Review moves per day | Average knowledge of the repertoire |
|---|---|---|
| 85% | 10.6 | 94.1% |
| 90% | 13.4 | 95.4% |
| 95% | 20.5 | 96.7% |

<p class="caption">Source: simulation of Caïssio's scheduler, 20 seeds × 365 days, 10% of days without training (project documentation, October 2026).</p>

Going from 90% to 95% costs over 50% more reviews for 1.3 points of knowledge. Hence Caïssio's default: **90%**, adjustable from 80 to 99% in the settings.

In practice, in Caïssio:

- each move of your repertoire has its own FSRS memory;
- the daily session groups the due moves into as few variations as possible, which you replay whole, as in a game;
- after 640 reviews, Caïssio offers to fit the parameters to your history, and adopts them only if they predict your most recent reviews better than the parameters in place;
- the Statistics screen compares your actual retention over 30 days with the desired retention.

## In short

SM-2 is still a good, simple rule. FSRS is a model: at any moment it estimates the probability that you recall a move, and it adapts to your memory. On public data it predicts better than SM-2 for nearly every user. For a repertoire of several hundred moves, it is the difference between reviewing whatever the calendar says and reviewing what you are actually about to forget.

You'll find both approaches in opening apps: our comparison [Best apps to learn chess openings, compared](/en/blog/chess-opening-trainer-apps/) shows how five of them schedule reviews.
