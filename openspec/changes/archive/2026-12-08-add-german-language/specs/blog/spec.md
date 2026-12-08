# Spec Delta

## MODIFIED Requirements

### Requirement: First article
The first article SHALL compare FSRS and SM-2 for learning chess openings: how each schedules a review, what the public FSRS benchmark measures, and why Caïssio replays whole variations, with figures from the app's own simulation; it SHALL be published in French, English, Spanish, Portuguese and German.

#### Scenario: Published at launch
- **WHEN** the site goes live
- **THEN** `/blog/` and `/en/blog/` list the FSRS vs SM-2 article

#### Scenario: Four languages
- **WHEN** a visitor opens the Spanish or Portuguese blog listing
- **THEN** the FSRS vs SM-2 article is listed in that language

#### Scenario: German
- **WHEN** a visitor opens `/de/blog/`
- **THEN** the FSRS vs SM-2 article is listed in German

### Requirement: Guide articles
The blog SHALL publish, in French, English, Spanish, Portuguese and German, three guides linked as translations of each other: how to learn a chess opening (choose lines, understand plans, learn whole variations, review them at spaced intervals, test them in games), how to analyse your own games (alone first, critical moments, opening against the repertoire, then the engine, lessons noted), and how to improve at chess (a weekly plan of play, tactics, openings, endgames and analysis).

#### Scenario: Three guides per language
- **WHEN** a visitor opens the blog listing in any language
- **THEN** it lists the three guides and the FSRS article in that language
