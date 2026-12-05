# localization Specification

## Purpose

Serve every page in French, English, Spanish and Brazilian Portuguese at stable, crawlable URLs, so each market finds and reads Caïssio in its own language.

## Requirements

### Requirement: Language URLs
The site SHALL serve French without prefix and the other languages under a prefix: `/` (fr), `/en/`, `/es/`, `/pt-br/`, with the `html` element's `lang` set to `fr`, `en`, `es` or `pt-BR`. A page SHALL keep the same path below the prefix in every language, except articles and pages with a translated path, whose path below the prefix is written in each language (for example the About page: `/a-propos/`, `/en/about/`, `/es/acerca-de/`, `/pt-br/sobre/`) and linked to its translations.

#### Scenario: Privacy policy in Portuguese
- **WHEN** a visitor opens `/pt-br/privacy/`
- **THEN** the privacy policy shows in Brazilian Portuguese with `lang="pt-BR"`

#### Scenario: About page in Spanish
- **WHEN** a visitor opens `/es/acerca-de/`
- **THEN** the About page shows in Spanish with `lang="es"`, and `/es/a-propos/` and `/es/about/` answer 404

### Requirement: No automatic redirect
The site SHALL NOT redirect a visitor or a crawler based on the browser language or location; it SHALL instead show, on the French root only, a dismissible banner proposing the visitor's browser language when that language is one of the other three, and remember the dismissal in local storage (no cookie).

#### Scenario: English browser on the root
- **GIVEN** a browser whose first language is English
- **WHEN** it opens `/`
- **THEN** the French page shows with a banner linking to `/en/`, and no redirect happens

#### Scenario: Banner dismissed
- **GIVEN** the visitor dismissed the banner
- **WHEN** they open `/` again
- **THEN** no banner shows

### Requirement: Language switcher
Every page SHALL offer a language switcher in the header and the footer that lists the four languages by their own name (Français, English, Español, Português) and leads to the same page in the chosen language.

#### Scenario: Switch on a blog article
- **GIVEN** an article that exists in English
- **WHEN** a visitor on its French version picks English
- **THEN** they land on the English version of the same article

#### Scenario: Article missing in the target language
- **GIVEN** an article with no Spanish version
- **WHEN** a visitor picks Español on it
- **THEN** they land on the Spanish blog listing

### Requirement: Complete translations
Every user-visible string of the site's pages SHALL exist in all four languages; the build SHALL fail when a key is missing in any language. French typography SHALL apply on French pages (no-break space before `: ; ! ?` and inside « »).

#### Scenario: Missing key
- **GIVEN** a string key present in French and missing in Spanish
- **WHEN** the site is built
- **THEN** the build fails naming the key and the language

### Requirement: Localized formats
Prices, numbers and dates SHALL be formatted per language: `19,99 €` in French, Spanish and Portuguese, `€19.99` in English; dates in the language's long form.

#### Scenario: Article date in Spanish
- **WHEN** an article published on 2026-12-15 renders on `/es/`
- **THEN** its date reads "15 de diciembre de 2026"
