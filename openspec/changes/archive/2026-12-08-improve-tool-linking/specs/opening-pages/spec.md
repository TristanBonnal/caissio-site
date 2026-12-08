## MODIFIED Requirements

### Requirement: Openings hub
The site SHALL publish an openings hub at `/ouvertures/`, `/en/openings/`, `/es/aperturas/` and `/pt-br/aberturas/`, linked as translations, with one `h1`, an introduction of 150 to 300 words on choosing an opening that links to the guide on learning an opening and to the opening quiz, and the 12 ready-made repertoires in two groups: White openings and Black openings.

#### Scenario: Hub in Spanish
- **WHEN** a visitor opens `/es/aperturas/`
- **THEN** they see a group of six White openings and a group of six Black openings, each linking to a page under `/es/aperturas/`

#### Scenario: Groups follow the app
- **WHEN** the hub renders in any language
- **THEN** Italian Game, Ruy Lopez, London System, Queen's Gambit, English Opening and "1.e4: Alapin and Advance" are under White, and Caro-Kann, Sicilian Najdorf, French Defense, Open Games (1…e5), Queen's Gambit Declined and Slav Defense are under Black, each under its name in the page language as the app names it

#### Scenario: Quiz from the hub introduction
- **WHEN** a visitor reads the introduction of `/pt-br/aberturas/`
- **THEN** it links to `/pt-br/ferramentas/qual-abertura-jogar/` in the same tab, where it discusses choosing by the positions one likes

### Requirement: Related links
Each opening page SHALL link to the hub, to the guide on learning an opening, to the opening quiz, and to at least two other opening pages in the same language, chosen because a player of this opening is likely to need them (the other side's repertoire against the same first move, or an opening sharing its structure).

#### Scenario: Caro-Kann related pages
- **WHEN** the English Caro-Kann page renders
- **THEN** it links to `/en/openings/`, to the English guide on learning an opening, to `/en/tools/which-chess-opening-to-play/`, and to at least two other English opening pages
