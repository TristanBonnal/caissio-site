# localization Specification

## Purpose

Serve every page in French, English, Spanish and Brazilian Portuguese at stable, crawlable URLs, so each market finds and reads Caïssio in its own language.

## Requirements

### Requirement: Language URLs
The site SHALL serve French without prefix and the other languages under a prefix: `/` (fr), `/en/`, `/es/`, `/pt-br/`, `/de/`, with the `html` element's `lang` set to `fr`, `en`, `es`, `pt-BR` or `de`. A page SHALL keep the same path below the prefix in every language, except articles and pages with a translated path, whose path below the prefix is written in each language and linked to its translations.

#### Scenario: Privacy policy in Portuguese
- **WHEN** a visitor opens `/pt-br/privacy/`
- **THEN** the privacy policy shows in Brazilian Portuguese with `lang="pt-BR"`

#### Scenario: About page in Spanish
- **WHEN** a visitor opens `/es/acerca-de/`
- **THEN** the About page shows in Spanish with `lang="es"`, and `/es/a-propos/` and `/es/about/` answer 404

#### Scenario: Home page in German
- **WHEN** a visitor opens `/de/`
- **THEN** the home page shows in German with `lang="de"`

#### Scenario: About page in German
- **WHEN** a visitor opens `/de/ueber/`
- **THEN** the About page shows in German, linked to `/a-propos/`, `/en/about/`, `/es/acerca-de/` and `/pt-br/sobre/`

### Requirement: No automatic redirect
The site SHALL NOT redirect a visitor or a crawler based on the browser language or location; it SHALL instead show, on the French root only, a dismissible banner proposing the visitor's browser language when that language is one of the other languages the site offers, and remember the dismissal in local storage (no cookie).

#### Scenario: English browser on the root
- **GIVEN** a browser whose first language is English
- **WHEN** it opens `/`
- **THEN** the French page shows with a banner linking to `/en/`, and no redirect happens

#### Scenario: Banner dismissed
- **GIVEN** the visitor dismissed the banner
- **WHEN** they open `/` again
- **THEN** no banner shows

#### Scenario: German browser on the root
- **GIVEN** a browser whose first language is German
- **WHEN** it opens `/`
- **THEN** the French page shows with a banner, in German, linking to `/de/`

### Requirement: Language switcher
Every page SHALL offer a language switcher in the header and the footer that lists the five languages by their own name (Français, English, Español, Português, Deutsch) and leads to the same page in the chosen language.

#### Scenario: Switch on a blog article
- **GIVEN** an article that exists in English
- **WHEN** a visitor on its French version picks English
- **THEN** they land on the English version of the same article

#### Scenario: Article missing in the target language
- **GIVEN** an article with no Spanish version
- **WHEN** a visitor picks Español on it
- **THEN** they land on the Spanish blog listing

#### Scenario: Switch to German on an opening page
- **WHEN** a visitor on `/en/openings/caro-kann-defense/` picks Deutsch
- **THEN** they land on `/de/eroeffnungen/caro-kann/`

### Requirement: Complete translations
Every user-visible string of the site's pages SHALL exist in all five languages; the build SHALL fail when a key is missing in any language. French typography SHALL apply on French pages (no-break space before `: ; ! ?` and inside « »), and German typography on German pages (quotation marks „ “, no space before `: ; ! ?`).

#### Scenario: Missing key
- **GIVEN** a string key present in French and missing in Spanish
- **WHEN** the site is built
- **THEN** the build fails naming the key and the language

#### Scenario: Missing German key
- **GIVEN** a string key present in the four other languages and missing in German
- **WHEN** the site is built
- **THEN** the build fails naming the key and `de`

### Requirement: Localized formats
Prices, numbers and dates SHALL be formatted per language: `19,99 €` in French, Spanish, Portuguese and German, `€19.99` in English; dates in the language's long form.

#### Scenario: Article date in Spanish
- **WHEN** an article published on 2026-12-15 renders on `/es/`
- **THEN** its date reads "15 de diciembre de 2026"

#### Scenario: Article date in German
- **WHEN** an article published on 2026-12-15 renders on `/de/`
- **THEN** its date reads "15. Dezember 2026"

### Requirement: German edition
Every page and article that exists in French, English, Spanish and Portuguese SHALL also exist in German under `/de/`, written natively, except the What's new page; paths translated in the other languages SHALL be translated in German too.

#### Scenario: Opening hub in German
- **WHEN** a visitor opens `/de/eroeffnungen/`
- **THEN** the openings hub shows in German with the 12 ready-made repertoires, each linking to a page under `/de/eroeffnungen/`

#### Scenario: Guides in German
- **WHEN** a visitor opens `/de/blog/`
- **THEN** every article that exists in the four other languages is listed in German

### Requirement: App languages stated
German pages SHALL state, next to every Google Play call to action and in a FAQ answer, that the app's interface is in English, French, Spanish and Portuguese, and SHALL make no statement that the app is available in German.

#### Scenario: Badge on the German home page
- **WHEN** the hero of `/de/` renders
- **THEN** a line next to the Google Play badge says, in German, that the app is in English, French, Spanish and Portuguese
