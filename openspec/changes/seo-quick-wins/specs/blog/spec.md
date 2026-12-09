## ADDED Requirements

### Requirement: Opening guide title
The guide on learning an opening SHALL have, in each language, a title that starts with the plural search phrase of that language: "Comment apprendre les ouvertures aux échecs" (fr), "How to learn chess openings" (en), "Cómo aprender aperturas de ajedrez" (es), "Como aprender aberturas de xadrez" (pt-BR), "Schacheröffnungen lernen" (de). The `h1` follows the title; the slug does not change.

#### Scenario: English title
- **WHEN** `/en/blog/how-to-learn-a-chess-opening/` renders
- **THEN** its `h1` starts with "How to learn chess openings" and its `title`, " | Caïssio" included, has at most 60 characters

#### Scenario: French title
- **WHEN** `/blog/apprendre-une-ouverture-aux-echecs/` renders
- **THEN** its title is "Comment apprendre les ouvertures aux échecs | Caïssio"

### Requirement: Opening guide questions
The guide on learning an opening SHALL show, in each language, after the body and before the Play Store card, a common questions section with 3 to 5 questions and their answers, among them how to memorise openings, how many openings to learn and how long learning one takes. Answers are plain text, without links; a number in an answer names its source. The questions SHALL be in the article's JSON-LD as `Question` items of a page typed `FAQPage`.

#### Scenario: Questions in Portuguese
- **WHEN** `/pt-br/blog/como-aprender-uma-abertura-de-xadrez/` renders
- **THEN** after the last section of the method, an "Perguntas frequentes" section shows 3 to 5 questions, one of them on how many openings to learn, each followed by its answer

#### Scenario: Structured questions
- **WHEN** the JSON-LD of `/de/blog/schacheroeffnung-lernen/` is read
- **THEN** its `WebPage` is also typed `FAQPage` and it has one `Question` per question shown, with the same text

#### Scenario: Readable without JavaScript
- **GIVEN** JavaScript is disabled
- **WHEN** `/es/blog/como-aprender-una-apertura-de-ajedrez/` opens
- **THEN** every question and its answer are in the HTML

#### Scenario: Other articles unchanged
- **WHEN** `/en/blog/fsrs-vs-sm-2/` renders
- **THEN** it has no common questions section and its `WebPage` is not typed `FAQPage`

### Requirement: Improvement guide snippet
The guide on improving at chess SHALL have, in each language, a meta description of 120 to 155 characters that opens on the reader's situation (they play a lot and their rating does not move) and names the weekly plan. Its English title SHALL be "How to improve at chess: a weekly training plan"; the other languages keep their title. The article body does not change.

#### Scenario: English snippet
- **WHEN** `/en/blog/how-to-improve-at-chess/` renders
- **THEN** its title is "How to improve at chess: a weekly training plan | Caïssio" and its description has 120 to 155 characters and speaks of a rating that does not move

#### Scenario: French title kept
- **WHEN** `/blog/progresser-aux-echecs/` renders
- **THEN** its title is still "Progresser aux échecs : un plan pour la semaine | Caïssio" and its description opens on the reader's situation
