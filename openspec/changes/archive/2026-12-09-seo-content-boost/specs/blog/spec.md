## ADDED Requirements

### Requirement: Analysis guide snippet
The guide on analysing your games SHALL have, in each language, a meta description of 120 to 155 characters that opens on the reader's situation (the engine shows where the game was lost, not why) and names the five-step routine. Its title SHALL start with the language's search phrase for the topic; in French, English and German it SHALL also name the 20-minute duration. The article body does not change.

#### Scenario: French snippet
- **WHEN** `/blog/analyser-ses-parties-d-echecs/` renders
- **THEN** its title is "Analyser ses parties d'échecs en 20 minutes | Caïssio" and its meta description has 120 to 155 characters, starts with "Le moteur" and contains "cinq étapes"

#### Scenario: English snippet
- **WHEN** `/en/blog/how-to-analyze-your-chess-games/` renders
- **THEN** its title starts with "How to analyse your chess games" and contains "20 minutes", and its description says the engine shows where you lost, never why

#### Scenario: Spanish title kept
- **WHEN** `/es/blog/como-analizar-tus-partidas-de-ajedrez/` renders
- **THEN** its title is still "Cómo analizar tus partidas de ajedrez | Caïssio" and its description names the five-step routine

### Requirement: Blog listing starting points
Each blog listing SHALL end, after the article list, with a section headed "where to start" in its language, of 80 to 150 words written natively, that links in its sentences to the guide on learning an opening, the guide on analysing your games and the openings hub of the same language.

#### Scenario: French listing
- **WHEN** a visitor scrolls past the last article of `/blog/`
- **THEN** a "Par où commencer" section links to `/blog/apprendre-une-ouverture-aux-echecs/`, `/blog/analyser-ses-parties-d-echecs/` and `/ouvertures/`

#### Scenario: Without JavaScript
- **GIVEN** JavaScript is disabled
- **WHEN** `/de/blog/` opens
- **THEN** the section and its links are in the HTML
