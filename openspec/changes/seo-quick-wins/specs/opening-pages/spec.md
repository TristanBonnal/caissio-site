## ADDED Requirements

### Requirement: Hub guide
Each openings hub SHALL end, after the White and Black groups, with a guide of 300 to 500 words written natively in its language, in two `h2` sections: the types of openings (open games after 1.e4 e5, semi-open defences to 1.e4, closed games after 1.d4 d5, flank openings), which places each of the 12 openings and links to its page in a sentence; then the openings that suit a beginner among the 12, and why.

#### Scenario: Types of openings in Spanish
- **WHEN** a visitor scrolls past the Black group of `/es/aperturas/`
- **THEN** a section on the types of openings links, inside its sentences, to each of the 12 pages under `/es/aperturas/`, the Caro-Kann among the semi-open defences and the English Opening among the flank openings

#### Scenario: Beginners in German
- **WHEN** a visitor reads the guide of `/de/eroeffnungen/`
- **THEN** a section names which of the 12 openings suit a beginner and says why

#### Scenario: Without JavaScript
- **GIVEN** JavaScript is disabled
- **WHEN** `/pt-br/aberturas/` opens
- **THEN** the guide, its links and its questions are in the HTML

### Requirement: Hub questions
Each openings hub SHALL end, after its guide, with a common questions section of 3 to 5 questions and answers in its language, on choosing and learning openings (not on the app). Answers are plain text, without links; a number in an answer names its source. The questions SHALL be in the hub's JSON-LD as `Question` items, the hub's page being typed both `CollectionPage` and `FAQPage`.

#### Scenario: Questions in French
- **WHEN** `/ouvertures/` renders
- **THEN** a "Questions fréquentes" section follows the guide with 3 to 5 questions, each followed by its answer

#### Scenario: Structured questions
- **WHEN** the JSON-LD of `/en/openings/` is read
- **THEN** its page is typed `CollectionPage` and `FAQPage`, its `ItemList` still lists the 12 openings, and it has one `Question` per question shown

### Requirement: Hub guide check
The release build SHALL fail, naming the hub and the language, when a hub's guide is missing, holds fewer than 300 or more than 500 words, does not link each of the 12 opening pages of its language, or when the hub shows fewer than 3 or more than 5 questions.

#### Scenario: Opening link removed
- **GIVEN** the Portuguese hub guide no longer links `/pt-br/aberturas/defesa-eslava/`
- **WHEN** the release build runs its checks
- **THEN** the build fails and names the Portuguese hub and `/pt-br/aberturas/defesa-eslava/`
