# Spec Delta

## MODIFIED Requirements

### Requirement: Title and description
Every page SHALL have a unique `title` of at most 60 characters ending with "Caïssio" and a unique meta description of 120 to 160 characters, in the page language. The home page title SHALL contain, within its first 40 characters, the language's search phrase for the app: "ouvertures d'échecs" (fr), "Chess Opening" (en), "aperturas de ajedrez" (es), "aberturas de xadrez" (pt-BR).

#### Scenario: Home title in English
- **WHEN** `/en/` renders
- **THEN** its title is "Chess Opening Trainer with Spaced Repetition | Caïssio" or another title of at most 60 characters that contains "Chess Opening" within its first 40 characters and ends with "Caïssio"

#### Scenario: Home title in French
- **WHEN** `/` renders
- **THEN** its title is "Apprendre ses ouvertures d'échecs, pour de bon | Caïssio" or another title of at most 60 characters that contains "ouvertures d'échecs" within its first 40 characters and ends with "Caïssio"

### Requirement: Canonical and hreflang
Every page SHALL declare an absolute canonical URL on `https://caissio.app` with a trailing slash, and `link rel="alternate" hreflang` entries for each language version that exists (`fr`, `en`, `es`, `pt-BR`) plus `x-default` pointing to the English version when one exists, and to the French version otherwise.

#### Scenario: Alternates of the home page
- **WHEN** `/es/` renders
- **THEN** it declares canonical `https://caissio.app/es/` and alternates for `/`, `/en/`, `/es/`, `/pt-br/` and `x-default` → `/en/`

#### Scenario: Article in two languages
- **GIVEN** an article written in French and English only
- **WHEN** its French version renders
- **THEN** it declares alternates for its French and English versions and `x-default` → its English version, and none for `es` or `pt-BR`

#### Scenario: Article in French only
- **GIVEN** an article written in French only
- **WHEN** it renders
- **THEN** it declares an alternate for its French version and `x-default` → its French version

#### Scenario: Translated paths
- **WHEN** `/a-propos/` renders
- **THEN** it declares alternates for `/a-propos/`, `/en/about/`, `/es/acerca-de/`, `/pt-br/sobre/` and `x-default` → `/en/about/`

#### Scenario: Sitemap agrees with the pages
- **WHEN** `/sitemap.xml` and its language sitemaps are read
- **THEN** each URL's `x-default` alternate is the same URL its page declares as `x-default`

## ADDED Requirements

### Requirement: Organization identity
On every page, the JSON-LD `Organization` SHALL carry, besides its name, URL and logo, a one-sentence description in the page language and `sameAs` links to the Caïssio Play Store listing (`https://play.google.com/store/apps/details?id=fr.tristan.caissio`) and to each public profile of Caïssio itself; the maintainer's public profiles listed on the About page are the `sameAs` of his `Person`, not of the `Organization`.

#### Scenario: Organization on an article
- **WHEN** the JSON-LD of any English article is read
- **THEN** its `Organization` has an English `description` and a `sameAs` list that contains the Play Store listing URL

### Requirement: Article author
The `BlogPosting` of every article SHALL name as author the maintainer's `Person`, whose `url` is the author section of the About page in the article's language.

#### Scenario: Author of a Spanish article
- **WHEN** the JSON-LD of a Spanish article is read
- **THEN** its author is a `Person` named Tristan Bonnal with `url` `https://caissio.app/es/acerca-de/#autor`

### Requirement: Search engine notification
After each publication, the URLs of pages that are new or whose visible content changed since the previous publication SHALL be submitted to IndexNow with the site's key, whose key file is served at `https://caissio.app/<key>.txt`. Nothing SHALL be submitted when no page changed, and a failed submission SHALL NOT fail or undo the publication.

#### Scenario: One article edited
- **GIVEN** a commit that changes the text of one English article only
- **WHEN** it is published
- **THEN** IndexNow receives that article's URL and not the URL of the legal notice

#### Scenario: Code change without new text
- **GIVEN** a commit that changes only styles or scripts
- **WHEN** it is published
- **THEN** no URL is submitted to IndexNow

#### Scenario: IndexNow unreachable
- **GIVEN** the IndexNow endpoint does not answer
- **WHEN** a publication completes
- **THEN** the new version stays live and the publication log notes the failed submission
