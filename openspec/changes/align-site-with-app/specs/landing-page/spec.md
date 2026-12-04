# Spec Delta

## MODIFIED Requirements

### Requirement: Feature sections
The page SHALL present these features, each with a benefit title, at most 3 short sentences or 4 bullets, and a real app screenshot where a capture of that screen exists (an icon card otherwise, never a fake screen): FSRS training on whole variations; synced games counting as reviews; learning by demo then from memory; repertoire and PGN/lichess import; 12 ready-made repertoires; explorer and offline Stockfish; game sync and error training; memory stats; 16 themes; offline and private.

#### Scenario: Screenshot language
- **GIVEN** a feature has a screenshot captured in the page language
- **WHEN** the page renders
- **THEN** that screenshot is shown, and the English one otherwise

#### Scenario: Pro feature marked
- **WHEN** a feature section describes something that is Pro in the app
- **THEN** the section carries a "Pro" tag

#### Scenario: Games counting as reviews
- **WHEN** a visitor reads the section after the daily training
- **THEN** it says that synced lichess and chess.com games update the review schedule: a repertoire move found in a game counts as reviewed, a move where the player left the repertoire comes back in the next session
- **AND** it carries no "Pro" tag

#### Scenario: Themes as in the app
- **WHEN** the themes section renders
- **THEN** it says 16 themes, 9 soft and 7 frosted glass (the app's own group names), each light or dark

### Requirement: Free and Pro comparison
The page SHALL show a comparison of Free and Pro whose lines match the app's rules: free daily review and learning (100 moves learnt and 100 reviewed per day), repertoires, imports, explorer, learning stats, game analysis, synced games counting as reviews, all boards and pieces, 4 themes; Pro lifts the daily limits and adds game stats, moves forgotten in games, preparation, analyses' summary, hard variations and moves, repertoire audit, play against Stockfish and 12 more themes.

#### Scenario: Daily training stays free
- **WHEN** a visitor reads the comparison
- **THEN** the Free column shows daily training as included, with its daily limit stated

#### Scenario: Games feeding the schedule are free
- **WHEN** a visitor reads the comparison
- **THEN** the line for synced games counting as reviews is included in both columns

### Requirement: FAQ
The page SHALL answer at least: is it free, what Pro adds and costs, is my data private, does it work offline, is there an iOS or web version (Android only for now), how lichess and chess.com are used, can I import my PGN, do my games count for my reviews, which languages. Each answer SHALL be collapsible and readable without JavaScript.

#### Scenario: JavaScript disabled
- **GIVEN** JavaScript is disabled
- **WHEN** a visitor opens a FAQ question
- **THEN** its answer expands

#### Scenario: Games and reviews
- **WHEN** a visitor opens "Do my games count for my reviews?" on `/en/`
- **THEN** the answer says that synced lichess and chess.com games (correspondence excluded) count for moves already learnt, and that this is free
