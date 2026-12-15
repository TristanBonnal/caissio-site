# opening-pages Specification

## Purpose

Give each ready-made repertoire of the app a page that players searching for that opening find and can learn from, built from the app's own lines, and lead them to train it in Caïssio.

## Requirements

### Requirement: Openings hub
The site SHALL publish an openings hub at `/ouvertures/`, `/en/openings/`, `/es/aperturas/`, `/pt-br/aberturas/` and `/de/eroeffnungen/`, linked as translations, with one `h1`, an introduction of 150 to 300 words on choosing an opening that links to the guide on learning an opening and to the opening quiz, and the 12 ready-made repertoires in two groups: White openings and Black openings.

#### Scenario: Hub in Spanish
- **WHEN** a visitor opens `/es/aperturas/`
- **THEN** they see a group of six White openings and a group of six Black openings, each linking to a page under `/es/aperturas/`

#### Scenario: Hub in German
- **WHEN** a visitor opens `/de/eroeffnungen/`
- **THEN** they see the 12 openings in two groups, each linking to its page under `/de/eroeffnungen/`

#### Scenario: Groups follow the app
- **WHEN** the hub renders in any language
- **THEN** Italian Game, Ruy Lopez, London System, Queen's Gambit, English Opening and "1.e4: Alapin and Advance" are under White, and Caro-Kann, Sicilian Najdorf, French Defense, Open Games (1…e5), Queen's Gambit Declined and Slav Defense are under Black, each under its name in the page language as the app names it

#### Scenario: Quiz from the hub introduction
- **WHEN** a visitor reads the introduction of `/pt-br/aberturas/`
- **THEN** it links to `/pt-br/ferramentas/qual-abertura-jogar/` in the same tab, where it discusses choosing by the positions one likes

### Requirement: Hub entries
Each hub entry SHALL show the repertoire's name in the page language, its one-line idea as the app states it, the number of chapters, and a diagram of the position after the opening's defining moves, and SHALL link to the opening page.

#### Scenario: Caro-Kann entry in English
- **WHEN** the English hub renders
- **THEN** the Caro-Kann entry shows "...c6 backs d5; the c8 bishop comes out before ...e6, then ...c5 hits d4.", "5 chapters" and the position after 1.e4 c6

### Requirement: Opening page URL
Each ready-made repertoire SHALL have a page under the hub with a slug in the page language, linked to its three translations, so that the language switcher leads to the same opening; its `title` SHALL contain the opening's name as written in that language.

#### Scenario: Italian Game in Portuguese
- **WHEN** a visitor on `/en/openings/italian-game/` picks Português
- **THEN** they land on `/pt-br/aberturas/abertura-italiana/`, whose title contains "Abertura Italiana"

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

### Requirement: Chapter section
Each chapter section SHALL show the chapter's name as an `h2`, its main line with move numbers and the page language's piece letters (fr R D T F C, en K Q R B N, es R D T A C, pt-BR R D T B C), a diagram of its key position, the app's notes on the chapter's moves, the side lines the chapter covers, and a written paragraph on the plans and the usual mistake in that line.

#### Scenario: Advance variation in French
- **WHEN** the French Caro-Kann page renders its "Variante d'avance" section
- **THEN** its main line starts "1.e4 c6 2.d4 d5 3.e5 Ff5" and the section contains the app's note "Le fou sort avant ...e6, qui l'enfermerait."

### Requirement: Lines from the app
Every line, chapter name, note, arrow and highlight on the hub and opening pages SHALL come from the app repo's ready-made repertoires as last imported. The import SHALL fail and name the file and the item when a line is illegal, or a chapter name or note has no text in one of the four languages.

#### Scenario: Line changed in the app
- **GIVEN** the app's London System gains a side line
- **WHEN** the import runs and the site is rebuilt
- **THEN** the London System pages in all four languages list that side line

#### Scenario: Note missing in Spanish
- **GIVEN** an app note key with French, English and Portuguese text but no Spanish text
- **WHEN** the import runs
- **THEN** it fails and names the key and the language

### Requirement: Written text kept in step
Each opening page's written text SHALL cover exactly the chapters of the imported repertoire: when an import adds or removes a chapter, the content check SHALL fail, naming the page and the chapter, until its written paragraph is added or removed.

#### Scenario: New chapter in the app
- **GIVEN** the app's Slav repertoire gains a fifth chapter
- **WHEN** the import runs and the content check follows
- **THEN** the check fails naming the four Slav pages and the new chapter

### Requirement: Opening page text
Each opening page SHALL be written natively in its language from one outline per opening, run 800 to 1,500 words, follow the voice guide and its avoid list, cite a source for every number, and make no claim about the app that the app repo does not support.

#### Scenario: Length check
- **WHEN** the content check runs
- **THEN** it fails, naming the page, for any opening page under 800 or over 1,500 words of written text

### Requirement: Opening call to action
After the questions, each opening page SHALL show a card inviting the reader to train the repertoire's chapters in Caïssio, stating the number of chapters and where to find the repertoire in the app with the app's own labels in the page language, and a Google Play badge with campaign `opening-<key>` (the repertoire's key in kebab case) and content `<app key>` (the repertoire's key in the app, which the app reads to suggest it).

#### Scenario: French Caro-Kann card
- **WHEN** a visitor taps the badge of the card on the French Caro-Kann page
- **THEN** Google Play opens with `hl=fr` and a referrer whose campaign is `opening-caro-kann` and whose content is `caro_kann`, and the card names the app's "Répertoires prêts" screen

### Requirement: Opening diagrams
Diagrams on the hub and opening pages SHALL follow the blog's board diagram rules (vector board, Caïssio's pieces, sharp up to 3×, alt text and caption), be seen from the repertoire's side, and draw the arrows and highlighted squares the app shows at that move, in the app's colors.

#### Scenario: Diagram from Black's side
- **WHEN** a Caro-Kann chapter diagram renders
- **THEN** Black is at the bottom, its alt text names the opening, the chapter and the side to move, and the app's arrows at that move are drawn

### Requirement: Opening structured data
The hub SHALL carry JSON-LD for a `CollectionPage` with an `ItemList` of the 12 opening pages; each opening page SHALL carry an `Article` whose author is the maintainer's `Person`, a `BreadcrumbList` (Caïssio, the hub, the opening) and `Question` items matching its visible questions.

#### Scenario: Breadcrumb of the French Slav page
- **WHEN** the JSON-LD of `/ouvertures/defense-slave/` is read
- **THEN** its breadcrumb lists Caïssio, the French hub `/ouvertures/` and the Slav page, in that order

### Requirement: Related links
Each opening page SHALL link to the hub, to the guide on learning an opening, to the opening quiz, and to at least two other opening pages in the same language, chosen because a player of this opening is likely to need them (the other side's repertoire against the same first move, or an opening sharing its structure).

#### Scenario: Caro-Kann related pages
- **WHEN** the English Caro-Kann page renders
- **THEN** it links to `/en/openings/`, to the English guide on learning an opening, to `/en/tools/which-chess-opening-to-play/`, and to at least two other English opening pages

### Requirement: German starter texts
On German opening pages and the German hub, the repertoires' names, one-line ideas, chapter names and move notes SHALL come from a German translation kept in the site, covering every key the app ships in its four languages; the import SHALL fail, naming the key, when the German translation lacks one, and SHALL report German keys the app no longer has.

#### Scenario: New note in the app
- **GIVEN** the app's Caro-Kann gains a move note in its four languages
- **WHEN** the import runs before the German translation has it
- **THEN** the import fails and names the note's key and `de`

#### Scenario: German note shown
- **WHEN** the German Caro-Kann page renders its advance variation
- **THEN** the main line uses German piece letters (K D T L S) and the note under it is the German translation of the app's note

### Requirement: Hub lists every opening page
Each openings hub SHALL link, inside its main content, every opening page written in its language, and the release build SHALL fail, naming the page, on an opening page its hub does not link.

#### Scenario: Hub that lists nothing stops the build
- **GIVEN** a build whose German hub links none of the German opening pages
- **WHEN** the release build runs its SEO check
- **THEN** the check fails and names each of the 12 German opening pages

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

### Requirement: Tarrasch Defense explained
Each Queen's Gambit Declined page SHALL have, among its 3 to 5 common questions, one that names the Tarrasch Defense in the page language and answers it in 40 to 90 words: the defence is 1.d4 d5 2.c4 e6 3.Nc3 c5 in the page's piece letters, Black accepts an isolated d-pawn for free piece play, and the app's repertoire plays the more solid lines instead.

#### Scenario: English question
- **WHEN** `/en/openings/queens-gambit-declined/` renders
- **THEN** its common questions include one containing "Tarrasch Defense", whose answer contains "3...c5" and says that the repertoire does not play it

#### Scenario: Every language
- **WHEN** `/ouvertures/gambit-dame-refuse/`, `/es/aperturas/gambito-de-dama-rehusado/`, `/pt-br/aberturas/gambito-da-dama-recusado/` and `/de/eroeffnungen/abgelehntes-damengambit/` render
- **THEN** each has the Tarrasch Defense question in its language, and at most 5 common questions

#### Scenario: Question in the structured data
- **WHEN** the FAQ structured data of `/pt-br/aberturas/gambito-da-dama-recusado/` is read
- **THEN** it holds the Tarrasch Defense question with the same text as the page

### Requirement: Tarrasch Defense not trained
The Queen's Gambit Declined pages SHALL not present the Tarrasch Defense as a line the app trains: no chapter, diagram or line block for it.

#### Scenario: No Tarrasch block
- **WHEN** `/en/openings/queens-gambit-declined/` renders
- **THEN** its chapter sections are the app's chapters only, none of them titled Tarrasch

### Requirement: Tarrasch names told apart
The Tarrasch chapter's written paragraph on each French Defense page SHALL contain one sentence saying that the chapter is the Tarrasch Variation of the French (3.Nd2), not the Tarrasch Defense of the Queen's Gambit Declined, with a link to the Queen's Gambit Declined page in the same language.

#### Scenario: Link from the French chapter
- **WHEN** a visitor reads the Tarrasch chapter of `/es/aperturas/defensa-francesa/`
- **THEN** it contains a sentence telling the two Tarrasch lines apart and a link to `/es/aperturas/gambito-de-dama-rehusado/`

#### Scenario: Every language
- **WHEN** the French Defense pages under `/ouvertures/`, `/en/openings/`, `/pt-br/aberturas/` and `/de/eroeffnungen/` render
- **THEN** each Tarrasch chapter links to the Queen's Gambit Declined page of its language
