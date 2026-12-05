# about-page Specification

## Purpose

Say plainly what Caïssio is and who makes it, in each language, so that visitors, search engines and AI assistants can tie the app and its guides to a real author.

## Requirements

### Requirement: About page
The site SHALL publish an About page at `/a-propos/`, `/en/about/`, `/es/acerca-de/` and `/pt-br/sobre/`, linked to each other as translations, with one `h1` and, in this order: a definition of Caïssio, who makes it and why, how it works, what it is not, how to reach its author, and the Play Store badge (campaign `about`).

#### Scenario: English About page
- **WHEN** a visitor opens `/en/about/`
- **THEN** they read, in English, the definition, the author section, how the app works, the not-affiliated sentence, the contact and the Google Play badge

#### Scenario: Language switch on the About page
- **GIVEN** a visitor on `/es/acerca-de/`
- **WHEN** they pick Français in the language switcher
- **THEN** they land on `/a-propos/`

### Requirement: One-sentence definition
The About page SHALL open, right under its `h1`, with one sentence of at most 200 characters that names Caïssio, says it is a free Android app, and states what it does for a chess player (training opening repertoires with spaced repetition and using the player's own games).

#### Scenario: Definition in French
- **WHEN** `/a-propos/` renders
- **THEN** its first paragraph is one sentence that contains "Caïssio", "application Android gratuite" and "répétition espacée"

### Requirement: Author section
The About page SHALL have a section about the maintainer, Tristan Bonnal, reachable by a stable anchor in each language (`#auteur`, `#author`, `#autor`, `#autor`), stating only facts the maintainer supplied (chess background, why he built Caïssio) and linking to the public profiles he chose to list.

#### Scenario: Byline target
- **WHEN** a visitor follows the author link of a French article
- **THEN** the browser shows `/a-propos/#auteur`, the author section

#### Scenario: No invented credential
- **WHEN** the author section renders
- **THEN** every rating, title, club or profile it names is one the maintainer supplied

### Requirement: Facts on the About page
Every statement about the app on the About page SHALL match the app repo (features, Free and Pro rules, license, privacy); the page SHALL show no rating, review, download count or user count until real ones exist, and SHALL keep the sentence saying Caïssio is not affiliated with lichess.org or Chess.com.

#### Scenario: How it works
- **WHEN** the "how it works" section renders
- **THEN** it names FSRS-6, offline use, no account, no data sent to the publisher and the GNU GPL v3 license, as the app repo states them

#### Scenario: No social proof
- **WHEN** the About page renders
- **THEN** it shows no star rating, review quote, download count or user count

### Requirement: About page structured data
The About page SHALL carry JSON-LD of type `AboutPage` whose main entity is the site's `Organization`, and a `Person` for the maintainer with his name, the URL of the author section and the public profiles listed on the page as `sameAs`.

#### Scenario: Person linked
- **WHEN** the JSON-LD of `/en/about/` is read
- **THEN** it holds a `Person` named Tristan Bonnal whose `url` is `https://caissio.app/en/about/#author`
