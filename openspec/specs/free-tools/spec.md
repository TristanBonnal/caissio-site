# free-tools Specification

## Purpose

Offer chess players free tools that answer what they search for (which opening to play, what an opening is called, how to plan a training week, how a result changes a rating), running entirely in the browser, each leading to the guides, the opening pages or the app.

## Requirements

### Requirement: Tools page
The site SHALL publish a tools page at `/outils/`, `/en/tools/`, `/es/herramientas/` and `/pt-br/ferramentas/`, linked as translations, with one `h1` and the four tools (which opening to play, opening name finder, training plan, Elo calculator), each with its name, one sentence on what it answers, and a link to its page.

#### Scenario: Tools in Portuguese
- **WHEN** a visitor opens `/pt-br/ferramentas/`
- **THEN** they see the four tools, each linking to a page under `/pt-br/ferramentas/`

### Requirement: Tool page
Each tool SHALL have a page under the tools page with a slug in the page language, linked to its translations, showing an `h1`, the tool, an explanation of its method of 300 to 600 words written natively, 3 to 5 questions with their answers, and a Google Play call to action with campaign `tool-<tool>`; the explanation and questions SHALL be in the HTML without JavaScript, and with JavaScript off the tool's place SHALL say that it needs JavaScript.

#### Scenario: JavaScript disabled
- **GIVEN** JavaScript is disabled
- **WHEN** a visitor opens `/en/tools/elo-calculator/`
- **THEN** they read the explanation and the questions, and a line where the calculator would be says it needs JavaScript

### Requirement: Tools stay in the browser
The tools SHALL compute everything in the browser: no request to another origin, nothing written to cookies or browser storage, and what the visitor enters sent nowhere. The audience measurement SHALL record tool pages without their query string.

#### Scenario: Network during use
- **WHEN** a visitor uses each of the four tools with the browser's network panel open
- **THEN** the only requests go to `caissio.app`, and the measurement hit for the page carries its path without `?`

### Requirement: Opening quiz questions
The opening quiz SHALL ask 7 questions with 3 or 4 answers each: the first move liked with White, sharp or quiet positions, time for theory per week, rating band, time control, and the kind of answer wanted to 1.e4 and to 1.d4.

#### Scenario: Questions in Spanish
- **WHEN** a visitor starts the quiz at `/es/herramientas/que-apertura-jugar/`
- **THEN** they answer 7 questions in Spanish, each with 3 or 4 choices

### Requirement: Opening quiz result
The quiz SHALL recommend, among the app's 12 ready-made repertoires, one White repertoire, one Black answer to 1.e4 and one Black answer to 1.d4, each with one or two sentences saying why and a link to its opening page; when the White repertoire starts with 1.e4 and covers only 1...e5, it SHALL add "1.e4: Alapin and Advance" for the other replies.

#### Scenario: Little theory, quiet positions, 1.d4
- **GIVEN** a visitor who likes 1.d4, prefers quiet positions and has under one hour a week for theory
- **WHEN** they finish the quiz
- **THEN** the White recommendation is the London System, linked to its opening page

#### Scenario: 1.e4 player
- **GIVEN** a visitor whose answers lead to the Italian Game
- **WHEN** the result shows
- **THEN** it also recommends "1.e4: Alapin and Advance" for the replies other than 1...e5

### Requirement: Quiz result shared and sent to the app
A quiz result SHALL be reproducible from its URL, whose query holds the answers, and the page's canonical URL SHALL stay the quiz page without query. The result's Play Store call to action SHALL carry campaign `tool-quiz` and the recommended repertoires' keys in the app as content, separated by commas.

#### Scenario: Shared result
- **GIVEN** a result URL copied by one visitor
- **WHEN** another visitor opens it
- **THEN** they see the same recommendations, and the page's canonical is the quiz page without query

#### Scenario: Result to the app
- **GIVEN** a result recommending the London System, the Caro-Kann and the Slav Defense
- **WHEN** the visitor taps the result's Google Play badge
- **THEN** the referrer's campaign is `tool-quiz` and its content is `london,caro_kann,slav`

### Requirement: Opening name finder
The finder SHALL accept moves (with English piece letters or the page language's), a PGN or a FEN, and show the name and ECO code of the last named position the line reaches in the lichess opening list (CC0, as shipped in the app repo), the name in the page language when the app translates it, the board position, and a link to the opening page when the line is in one of the 12 ready-made repertoires. An illegal move SHALL be named in an error message, without losing the input.

#### Scenario: Advance Caro-Kann
- **WHEN** a visitor enters "1.e4 c6 2.d4 d5 3.e5"
- **THEN** the finder shows "Caro-Kann Defense: Advance Variation", code B12, and links to the Caro-Kann page in the page language

#### Scenario: French piece letters
- **WHEN** a visitor on `/outils/nom-d-une-ouverture/` enters "1.e4 e5 2.Cf3 Cc6 3.Fb5"
- **THEN** the finder shows code C60 with the opening's name and links to the Ruy Lopez page `/ouvertures/partie-espagnole/`

#### Scenario: Illegal move
- **WHEN** a visitor enters "1.e4 e5 2.Ke3"
- **THEN** the finder says that move 2 for White, Ke3, is illegal, and the input stays as typed

### Requirement: Training plan week
The training plan SHALL take the hours per week (1 to 10, in half hours) and the days available (3 to 7), and lay out a week, day by day with minutes, by the guide on improving at chess: tactics and game analysis first, openings as short reviews, one endgame position a week, long games with their analysis on the longest days. The plan SHALL be printable and reproducible from its URL.

#### Scenario: Printed plan
- **GIVEN** a plan for 3 hours on 5 days
- **WHEN** the visitor prints the page
- **THEN** the printout shows the week's table with days and minutes, without the site's header, footer or download bar

### Requirement: Training plan scaling
At about 4 hours a week the plan SHALL match the guide's typical week; with less time it SHALL keep the same proportions; with more time it SHALL add long games and their analysis, not opening study.

#### Scenario: The guide's week
- **GIVEN** 4 hours a week on 7 days
- **WHEN** the plan shows
- **THEN** it has tactics then opening review on four weekdays, one endgame position on one weekday, and a game with its analysis on two days, as in the guide's table

#### Scenario: More time
- **GIVEN** 8 hours a week on 7 days
- **WHEN** the plan shows
- **THEN** the hours added beyond the 4-hour week go to long games and their analysis, and the opening minutes are the same as in the 4-hour week

### Requirement: Elo calculator
The Elo calculator SHALL take a rating, a K factor (40, 20 or 10, with the rules for choosing it) and a list of games (opponent's rating and result), and show for each game the expected score and the rating change, then the total change, the new rating and the performance rating, all by the FIDE Rating Regulations, whose edition and date the page names.

#### Scenario: Win between equals
- **GIVEN** a rating of 1800 and K = 20
- **WHEN** the visitor enters a win against an 1800-rated opponent
- **THEN** the expected score is 0.50, the change is +10 and the new rating is 1810

#### Scenario: Performance
- **GIVEN** three games against opponents rated 1800 with a total of 1.5 points
- **WHEN** the calculator shows the results
- **THEN** the performance rating is 1800

### Requirement: Tools structured data
Each tool page SHALL carry JSON-LD for a `WebApplication` (name, educational category, free of charge, page language), a `BreadcrumbList` (Caïssio, the tools page, the tool) and `Question` items matching its visible questions; the tools page SHALL carry a `CollectionPage` with an `ItemList` of the four tools.

#### Scenario: Calculator data
- **WHEN** the JSON-LD of `/en/tools/elo-calculator/` is read
- **THEN** it holds a `WebApplication` that is free of charge and a breadcrumb ending with the calculator

### Requirement: Tools JavaScript budget
The JavaScript a tool page downloads without interaction SHALL weigh at most 180 KB gzipped; the finder's opening list SHALL load only once the visitor first enters a line, and weigh at most 150 KB gzipped.

#### Scenario: Finder before use
- **WHEN** `/en/tools/opening-name-finder/` loads and the visitor has typed nothing
- **THEN** the opening list has not been requested

### Requirement: Tool page related links
Below its call to action, each tool page SHALL show a "related" list linking, in the page language, to every other tool page under its name and to the guide that goes with the tool: the guide on learning an opening for the quiz, on analysing your games for the finder, and on improving at chess for the training plan and the Elo calculator. The links SHALL be in the HTML without JavaScript.

#### Scenario: Quiz in English
- **WHEN** a visitor scrolls past the call to action of `/en/tools/which-chess-opening-to-play/`
- **THEN** they see links to `/en/tools/opening-name-finder/`, `/en/tools/chess-training-plan/`, `/en/tools/elo-calculator/` and `/en/blog/how-to-learn-a-chess-opening/`, and no link to the quiz itself

#### Scenario: Elo calculator in French without JavaScript
- **GIVEN** JavaScript is disabled
- **WHEN** a visitor opens `/outils/calcul-elo/`
- **THEN** the related list links to the three other French tool pages and to `/blog/progresser-aux-echecs/`

### Requirement: Tools linked from content
In every language, the main content of articles and opening pages SHALL link to each tool page: the guide on learning an opening and every opening page to the quiz, the guide on analysing your games to the finder, and the guide on improving at chess to the training plan and to the Elo calculator, each link in the sentence that raises the tool's question.

#### Scenario: Calculator from the German guide
- **WHEN** a reader of `/de/blog/besser-schach-spielen/` reaches the section on measuring progress over months
- **THEN** it links to `/de/tools/elo-rechner/` in the same tab

### Requirement: No orphan tool
Building the site SHALL fail, naming the tool and the language, when a tool page in some language is linked from no page's main content other than tool pages and the tools page; links in the header and the footer SHALL NOT count.

#### Scenario: Link removed from a guide
- **GIVEN** the Spanish guide on improving at chess no longer links to `/es/herramientas/calculadora-elo/`, and no other Spanish article or opening page does
- **WHEN** the site is built
- **THEN** the build fails with a message naming the Elo calculator and Spanish

### Requirement: Tools page starting points
Each tools page SHALL end, after the list of tools, with a section headed "where to start" in its language, of 80 to 150 words written natively, that links in its sentences to the guide on learning an opening and to the openings hub of the same language, and says which tool answers which moment (choosing an opening, naming one met in a game, planning the week, a rating after a tournament).

#### Scenario: Portuguese tools page
- **WHEN** a visitor scrolls past the four tools on `/pt-br/ferramentas/`
- **THEN** a section links to `/pt-br/blog/como-aprender-uma-abertura-de-xadrez/` and `/pt-br/aberturas/` within its sentences

#### Scenario: Tools list first
- **WHEN** `/en/tools/` renders at 375 px
- **THEN** the four tools come before the section, right after the introduction

### Requirement: Elo calculator search phrase
The English Elo calculator page `/en/tools/elo-calculator/` SHALL have a `title` and an `h1` that start with "FIDE rating calculator" (any capitalisation), a title of at most 60 characters including the site name suffix, and at least one occurrence of "FIDE rating calculator" or "FIDE ratings calculator" in its method text or common questions. Its URL SHALL not change.

#### Scenario: Title and heading
- **WHEN** `/en/tools/elo-calculator/` renders
- **THEN** its `title` starts with "FIDE rating calculator", is at most 60 characters long and ends with "Caïssio", and its single `h1` starts with "FIDE rating calculator"

#### Scenario: Phrase in the text
- **WHEN** a visitor reads the method text and the questions of `/en/tools/elo-calculator/`
- **THEN** the phrase "FIDE rating calculator" appears at least once outside the `h1`

#### Scenario: Other languages unchanged
- **WHEN** `/es/herramientas/calculadora-elo/` renders
- **THEN** its title still starts with "Calculadora Elo FIDE"
