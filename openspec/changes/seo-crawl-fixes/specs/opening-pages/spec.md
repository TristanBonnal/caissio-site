## MODIFIED Requirements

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

## ADDED Requirements

### Requirement: Hub lists every opening page
Each openings hub SHALL link, inside its main content, every opening page written in its language, and the release build SHALL fail, naming the page, on an opening page its hub does not link.

#### Scenario: Hub that lists nothing stops the build
- **GIVEN** a build whose German hub links none of the German opening pages
- **WHEN** the release build runs its SEO check
- **THEN** the check fails and names each of the 12 German opening pages
