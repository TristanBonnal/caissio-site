## MODIFIED Requirements

### Requirement: Feature sections
The page SHALL present these features, each with a benefit title, at most 3 short sentences or 4 bullets, and a real app screenshot where one exists (an icon card otherwise, never a fake screen): FSRS training on whole variations; synced games counting as reviews; learning by demo then from memory; repertoire and PGN/lichess import; 12 ready-made repertoires; endgames; explorer and offline Stockfish; game sync and error training; memory stats; 16 themes; offline and private.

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

### Requirement: Ready-made repertoires lead to their pages
The home page's ready-made repertoires section SHALL link each opening it names to its opening page and end with a link to the openings hub, in the page language. Under the openings it SHALL name the app's two trap repertoires by their names in the app (in English for German), say that they are free and hold traps to set and traps to avoid, the most played on lichess, without linking them.

#### Scenario: Caro-Kann named on the home page
- **WHEN** a visitor taps "Caro-Kann" in the ready-made repertoires section of `/en/`
- **THEN** they land on `/en/openings/caro-kann-defense/`

#### Scenario: Link to the hub
- **WHEN** the ready-made repertoires section renders on `/`
- **THEN** it ends with a link to `/ouvertures/`

#### Scenario: Trap repertoires named
- **WHEN** the ready-made repertoires section renders on `/`
- **THEN** it names « Pièges avec les Blancs » and « Pièges avec les Noirs » as free, with traps to set and traps to avoid
- **AND** neither name is a link

## ADDED Requirements

### Requirement: Endgames feature
The endgames section SHALL come right after the ready-made repertoires and before the explorer, say 61 classic endings in 9 themes, each a lesson then played against the best defence judged by the tablebase and reviewed with spaced repetition, and show the app's screen of the Lucena lesson; its Pro bullet SHALL be the one saying that the 3 basic endgames are free and the 58 others Pro.

#### Scenario: Endgames after the ready-made repertoires
- **WHEN** a visitor scrolls the features of `/en/`
- **THEN** the endgames section comes right after the ready-made repertoires and before the explorer
- **AND** it shows the app's screen of the Lucena lesson, with an alternative text describing it

#### Scenario: Free endgames stated
- **WHEN** a visitor reads the endgames section
- **THEN** one bullet says that the 3 basic endgames are free and the 58 others are Pro, and of the bullets only that one carries the "Pro" tag
- **AND** the section's kicker carries the "Pro" tag, as for every section holding a Pro bullet

#### Scenario: German page shows the English screen
- **WHEN** the endgames section renders on `/de/`
- **THEN** it shows the English capture of the Lucena lesson, with German text around it

### Requirement: Endgames in the comparison
The Free/Pro comparison SHALL hold an endgames line, after the themes line and before the lines only Pro includes, giving the 3 basic endgames in Free and all 61 in Pro, as the app's rules do.

#### Scenario: Endgames line
- **WHEN** a visitor reads the comparison on `/en/`
- **THEN** an endgames line reads "3 basic endgames" in the Free column and "All 61" in the Pro column
