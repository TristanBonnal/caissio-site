## MODIFIED Requirements

### Requirement: Opening page structure
An opening page SHALL show, in this order: the opening's name in an `h1`, a key points box of 3 to 5 points, who the opening suits and its main idea, one section per chapter of the app's repertoire in the app's order, the opening's figures section, 3 to 5 questions with their answers, the call-to-action card, and links to related pages.

#### Scenario: Caro-Kann chapters
- **WHEN** a visitor opens `/en/openings/caro-kann-defense/`
- **THEN** it has five chapter sections, titled as the app titles the Caro-Kann chapters in English, in the app's order

#### Scenario: Figures between chapters and questions
- **WHEN** a visitor opens `/de/eroeffnungen/caro-kann/`
- **THEN** the figures section comes after the last chapter section and before the common questions

#### Scenario: Questions readable without JavaScript
- **GIVEN** JavaScript is disabled
- **WHEN** a visitor opens an opening page
- **THEN** every question and its answer are in the page

## ADDED Requirements

### Requirement: Opening figures
Each opening page SHALL have a figures section titled with the opening's name and lichess games, showing for the study's 8 rating bands: the moves of the position counted, noting that other move orders count; a chart of the share of games reaching it by band; and a table with one row per band of games, share, the opening's side's score and median move of leaving the book. A band below 2,000 games reads "too few games".

#### Scenario: Slav figures in Spanish
- **WHEN** a visitor opens `/es/aperturas/defensa-eslava/`
- **THEN** the figures section names the position "1.d4 d5 2.c4 c6", shows a chart and a table with 8 rows, and gives Black's score

#### Scenario: Thin band
- **GIVEN** the Najdorf has fewer than 2,000 sampled games under 1000
- **WHEN** a visitor opens `/en/openings/sicilian-najdorf/`
- **THEN** that row reads "too few games" and the chart shows no bar for that band

### Requirement: Opening figures source
The figures section SHALL end with its source: the lichess open database, the study's month in the page language, a link to the study's methods section in the page language, and a link to `repertoires.csv`.

#### Scenario: Spanish source links
- **WHEN** a visitor opens `/es/aperturas/defensa-eslava/`
- **THEN** the figures section links to the methods of the Spanish study and to `/data/opening-depth/2026-11/repertoires.csv`

### Requirement: Opening figures display
The figures section SHALL be in the page language and readable without JavaScript. Its chart SHALL be an SVG drawn at build time with an alt text stating its main finding, and the page SHALL load no chart library. At 375 px the page SHALL not scroll horizontally; a table wider than the screen scrolls inside its own frame.

#### Scenario: Narrow screen
- **GIVEN** a 375 px wide screen
- **WHEN** a visitor opens `/pt-br/aberturas/gambito-da-dama/`
- **THEN** the page has no horizontal scroll, and the chart and the table fit or scroll inside their own frame

#### Scenario: Without JavaScript
- **GIVEN** JavaScript is disabled
- **WHEN** a visitor opens `/ouvertures/caro-kann/`
- **THEN** the chart, the table and the source line are in the page

### Requirement: Opening figures text
Each opening's figures section SHALL open with 2 or 3 sentences written for that opening in each language (40 to 100 words), that say what its figures show, such as how its share or its side's score changes with rating, or how long players stay in theory compared with the study's average. Every number in these sentences SHALL be read from the aggregates file, so that the text and the table never disagree; the sentences follow `docs/voice.md`.

#### Scenario: Number from the aggregates
- **WHEN** the French Caro-Kann sentences quote the share of games at 2000-2199
- **THEN** the number shown equals that band's share in the table below

### Requirement: Opening figures check
The release build SHALL fail when an opening page in any of the five languages has no figures section, a table without its 8 band rows, no link to `repertoires.csv` or to the study, or figures sentences outside 2 to 3 sentences or 40 to 100 words, and SHALL fail when a sentence asks for a number the aggregates file does not hold. Each failure SHALL name the page and the language.

#### Scenario: Missing sentences
- **GIVEN** the German London System page has a figures section with no sentences
- **WHEN** the release build runs
- **THEN** it fails and names the German London System page
