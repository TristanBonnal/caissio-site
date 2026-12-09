# blog Specification

## Purpose

Bring search traffic from chess players' questions about learning and remembering openings, through articles that lead to the app.

## Requirements

### Requirement: Blog listing
Each language SHALL have a blog listing at `/blog/` under its prefix, showing the articles that exist in that language, newest first, each with title, date, reading time, summary, and its cover image when the article has one. The listing's `h1`, title and introduction SHALL present the blog as guides to improve at chess (openings, game analysis, training), not as opening study alone; the menu label stays "Blog".

#### Scenario: Listing in English
- **WHEN** a visitor opens `/en/blog/`
- **THEN** they see every English article, newest first

#### Scenario: Language with no article
- **GIVEN** a language with no article yet
- **WHEN** its blog listing opens
- **THEN** it says that articles are coming and links to the articles in English

#### Scenario: Listing heading names the subject
- **WHEN** the blog listing renders in French, English, Spanish or Portuguese
- **THEN** its `h1` and title contain "progresser aux échecs", "improve at chess", "mejorar en ajedrez" or "melhorar no xadrez" respectively, and its `h1` is not the bare word "Blog"

### Requirement: Article page
An article SHALL live at `/blog/<slug>/` under its language prefix, with a localized slug, and show its title as `h1`, a byline naming its author and linking to the author section of the About page in the same language, date, reading time, its key points box, the body, a call-to-action card to the Play Store (campaign `blog-<slug>`) after the body, and links to the other articles.

#### Scenario: Reading an article
- **WHEN** a visitor reaches the end of an article
- **THEN** a card invites them to try Caïssio with a Play Store badge

#### Scenario: Byline
- **WHEN** a visitor opens `/pt-br/blog/como-melhorar-no-xadrez/`
- **THEN** a byline under the title names Tristan Bonnal and links to `/pt-br/sobre/#autor`

#### Scenario: Key points before the body
- **WHEN** a visitor opens any article
- **THEN** a box labelled "L'essentiel", "Key points", "Lo esencial" or "O essencial" (by language) lists the article's key points between the date line and the first paragraph of the body, and it is in the HTML without JavaScript

### Requirement: Article translations linked
Translations of one article SHALL be linked to each other by a shared identifier, so that hreflang and the language switcher point to the same article.

#### Scenario: French and English versions
- **GIVEN** an article exists in French and English
- **WHEN** either version renders
- **THEN** it declares the other as its hreflang alternate

### Requirement: Article content rules
Articles SHALL be written in Markdown with front matter (title, description, date, optional updated date, optional cover, identifier, and 3 to 5 key points of at most 160 characters each that together answer the title's question), support tables, figures and chess diagrams as images, and every claim with a number SHALL cite its source (public study, benchmark or the app's simulation).

#### Scenario: Figure with source
- **WHEN** an article states a retention figure
- **THEN** the sentence or its caption names where the figure comes from

#### Scenario: Missing key points
- **GIVEN** an article whose front matter has no key points, fewer than 3, more than 5, or one longer than 160 characters
- **WHEN** the content check runs
- **THEN** it fails and names the article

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

### Requirement: Guide article form
Each guide SHALL run 1,000 to 2,000 words, have a slug in its language, show at least one board diagram where a position is discussed, link to the two other guides and to the FSRS article in the same language, and end with the Play Store card. The guide on learning an opening SHALL also link to the openings hub in its language, where it discusses choosing lines.

#### Scenario: Spanish opening guide
- **WHEN** a visitor opens `/es/blog/como-aprender-una-apertura-de-ajedrez/`
- **THEN** they read the Spanish guide, with its diagrams, links to the two other guides and the Caïssio card at the end

#### Scenario: Language switch on a guide
- **GIVEN** a visitor reading the English analysis guide
- **WHEN** they switch to Portuguese
- **THEN** they land on the Portuguese analysis guide, not on the blog listing

#### Scenario: Opening guide leads to the hub
- **WHEN** a visitor reads the French guide on learning an opening
- **THEN** its section on choosing lines links to `/ouvertures/`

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

### Requirement: Guides lead to their tools
The guide on improving at chess SHALL link to the training plan tool, and the guide on analysing games to the opening name finder, in the same language, where the text discusses what the tool does.

#### Scenario: Improve guide leads to the training plan
- **WHEN** a visitor reads the English guide on improving at chess
- **THEN** its typical week section links to the English training plan tool

#### Scenario: Analysis guide leads to the finder
- **WHEN** a visitor reads the Spanish guide on analysing games
- **THEN** its section on the opening links to the Spanish opening name finder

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
