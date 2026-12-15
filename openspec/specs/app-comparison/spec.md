# app-comparison Specification

## Purpose

Answer "which app should I use to learn my chess openings?" with a fair, sourced and dated comparison that players can trust and that search engines and AI assistants can quote, with Caïssio among the candidates.

## Requirements

### Requirement: Comparison article
The blog SHALL publish, in French, English, Spanish, Portuguese and German, linked as translations, an article of 1,200 to 2,000 words comparing Caïssio, Chessable, Chessbook, Listudy and Chess Prep Pro for learning chess openings, at `/blog/applis-pour-apprendre-ses-ouvertures/`, `/en/blog/chess-opening-trainer-apps/`, `/es/blog/apps-para-aprender-aperturas-de-ajedrez/`, `/pt-br/blog/apps-para-aprender-aberturas-de-xadrez/` and `/de/blog/eroeffnungstrainer-apps/`.

#### Scenario: Listed in every language
- **WHEN** a visitor opens the blog listing in any of the five languages
- **THEN** the comparison is listed in that language

#### Scenario: Language switch
- **GIVEN** a visitor reading `/en/blog/chess-opening-trainer-apps/`
- **WHEN** they pick Deutsch
- **THEN** they land on `/de/blog/eroeffnungstrainer-apps/`

### Requirement: Answer first
The article's key points SHALL answer the question by kind of player (for example: a player who wants courses by titled players, one who builds a repertoire on a computer, one who trains on an Android phone, offline or without an account, one who wants a free web tool), each naming the app that suits that player.

#### Scenario: Reading only the key points
- **WHEN** a reader reads only the key points box of the French article
- **THEN** they know which of the five apps fits a player who trains on an Android phone without an account, and which fits a player who wants to build a repertoire on a computer

### Requirement: Comparison table
The article SHALL hold one table, readable without JavaScript, with one column per app and the same rows for all: platforms, what is free, paid plans and their prices, how reviews are scheduled, what is trained (whole lines or single moves), own repertoire or ready-made courses, PGN import, use offline, account required, interface languages.

#### Scenario: JavaScript disabled
- **GIVEN** JavaScript is disabled
- **WHEN** a reader opens the Spanish article
- **THEN** the table shows the five apps and every row

#### Scenario: Narrow phone
- **WHEN** the article renders at 375 px wide
- **THEN** the table scrolls horizontally inside its own box, its first column stays readable, and the page itself does not scroll horizontally

### Requirement: Sourced and dated facts
Every fact about an app other than Caïssio SHALL come from that app's own website, help pages or store listing, linked from the article, and the article SHALL state the date the facts were checked next to the table. A fact the publisher does not state SHALL read "not stated" in the page language, never an estimate. Facts about Caïssio SHALL match the app repo.

#### Scenario: Unknown scheduling method
- **GIVEN** a publisher that does not say which algorithm schedules its reviews
- **WHEN** the table renders
- **THEN** that cell reads "not stated" (or "non précisé", "no indicado", "não informado", "nicht angegeben"), and no algorithm is named for that app

#### Scenario: Checking a price
- **WHEN** a reader follows the source link of Chessbook's prices
- **THEN** it opens Chessbook's own pricing page or store listing in a new tab, and the table's check date is shown above or below the table

### Requirement: Fair comparison
The article SHALL give each of the five apps a section stating at least one situation where it is the better choice, SHALL state Caïssio's limits (Android only, no web app) as plainly as the others', and SHALL show no rating, score, stars, screenshot of another app or overall winner. It SHALL say that the names belong to their owners and that Caïssio is not affiliated with them.

#### Scenario: Where a competitor wins
- **WHEN** a reader looks for when Chessable is the better choice
- **THEN** its section names a situation where it beats Caïssio, without disparaging wording

#### Scenario: Caïssio's limits
- **WHEN** a reader on an iPhone reads the article
- **THEN** they learn that Caïssio runs on Android only and which of the other apps run on iOS

### Requirement: Facts kept current
The article SHALL carry the date its facts were last checked, shown as its updated date; the content check SHALL print a warning naming the article when that date is more than 180 days before the build, without failing the build.

#### Scenario: Stale facts
- **GIVEN** the comparison's facts were last checked 200 days before the build
- **WHEN** the content check runs
- **THEN** it prints a warning naming each language's comparison article and exits successfully

### Requirement: Comparison linked from related articles
In each language, the guide on learning an opening, where it discusses reviewing lines, and the FSRS vs SM-2 article SHALL link to the comparison in the same language; the comparison SHALL link to both and to the openings hub.

#### Scenario: From the Portuguese opening guide
- **WHEN** a reader follows the link in the reviewing section of `/pt-br/blog/como-aprender-uma-abertura-de-xadrez/`
- **THEN** they land on `/pt-br/blog/apps-para-aprender-aberturas-de-xadrez/` in the same tab

#### Scenario: From the comparison to the hub
- **WHEN** a reader of the French comparison follows its link to the openings
- **THEN** they land on `/ouvertures/`

### Requirement: Comparison title search phrase
The comparison article's `title` and `h1` SHALL contain, in each language, the "best apps to learn chess openings" phrase as searchers write it in that language (case ignored), in a title of at most 60 characters including the site name suffix.

#### Scenario: English title
- **WHEN** `/en/blog/chess-opening-trainer-apps/` renders
- **THEN** its `title` and its single `h1` contain "best apps to learn chess openings", and the title is at most 60 characters long and ends with "Caïssio"

#### Scenario: French, Spanish and Portuguese titles
- **WHEN** the French, Spanish and Portuguese articles render
- **THEN** their titles contain "meilleures applis pour apprendre ses ouvertures", "mejores apps para aprender aperturas de ajedrez" and "melhores apps para aprender aberturas de xadrez" respectively, each at most 60 characters long

#### Scenario: German title
- **WHEN** `/de/blog/eroeffnungstrainer-apps/` renders
- **THEN** its `title` contains "besten Apps" and "Schacheröffnungen" and is at most 60 characters long

### Requirement: Comparison retitled in place
Retitling the comparison article SHALL keep its five URLs, without redirect, and SHALL leave its `updated` date unchanged, since that date records when its facts were last checked.

#### Scenario: URLs kept
- **WHEN** a visitor opens `/blog/applis-pour-apprendre-ses-ouvertures/`
- **THEN** the article is served at that URL with status 200, without a redirect, and still shows the date its facts were last checked
