# Spec Delta

## ADDED Requirements

### Requirement: Guide articles
The blog SHALL publish, in French, English, Spanish and Portuguese, three guides linked as translations of each other: how to learn a chess opening (choose lines, understand plans, learn whole variations, review them at spaced intervals, test them in games), how to analyse your own games (alone first, critical moments, opening against the repertoire, then the engine, lessons noted), and how to improve at chess (a weekly plan of play, tactics, openings, endgames and analysis).

#### Scenario: Three guides per language
- **WHEN** a visitor opens the blog listing in any language
- **THEN** it lists the three guides and the FSRS article in that language

### Requirement: Guide article form
Each guide SHALL run 1,000 to 2,000 words, have a slug in its language, show at least one board diagram where a position is discussed, link to the two other guides and to the FSRS article in the same language, and end with the Play Store card.

#### Scenario: Spanish opening guide
- **WHEN** a visitor opens `/es/blog/como-aprender-una-apertura-de-ajedrez/`
- **THEN** they read the Spanish guide, with its diagrams, links to the two other guides and the Caïssio card at the end

#### Scenario: Language switch on a guide
- **GIVEN** a visitor reading the English analysis guide
- **WHEN** they switch to Portuguese
- **THEN** they land on the Portuguese analysis guide, not on the blog listing

### Requirement: Board diagrams
Diagrams SHALL be images generated from a FEN position by a project script, with Caïssio's own piece set (credited in the legal notice), the board's colors from the app's Harbor board, an alt text naming the position and the side to move, and a caption; the board, coordinates and arrows SHALL be vector, and the pieces SHALL stay sharp up to a 3× screen density.

#### Scenario: Diagram in an article
- **WHEN** an article shows the position after 1.e4 e5 2.Nf3 Nc6 3.Bb5
- **THEN** the diagram is an SVG image with the Ruy Lopez position in Caïssio's pieces, its alt text names it and says it is Black to move

### Requirement: External links in a new tab
Links in Markdown content (articles and Markdown pages) that lead to another site SHALL open in a new tab, with a screen-reader hint in the page's language; links within caissio.app SHALL open in place.

#### Scenario: Source link in a guide
- **WHEN** a reader follows a guide's link to a study or a Wikipedia article
- **THEN** it opens in a new tab and the guide stays open

#### Scenario: Link to another guide
- **WHEN** a reader follows a guide's link to the FSRS article
- **THEN** it opens in the same tab

## MODIFIED Requirements

### Requirement: First article
The first article SHALL compare FSRS and SM-2 for learning chess openings: how each schedules a review, what the public FSRS benchmark measures, and why Caïssio replays whole variations, with figures from the app's own simulation; it SHALL be published in French, English, Spanish and Portuguese.

#### Scenario: Published at launch
- **WHEN** the site goes live
- **THEN** `/blog/` and `/en/blog/` list the FSRS vs SM-2 article

#### Scenario: Four languages
- **WHEN** a visitor opens the Spanish or Portuguese blog listing
- **THEN** the FSRS vs SM-2 article is listed in that language
