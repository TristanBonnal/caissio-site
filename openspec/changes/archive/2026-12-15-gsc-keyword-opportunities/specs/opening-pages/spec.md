## ADDED Requirements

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
