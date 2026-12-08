# Spec Delta

## MODIFIED Requirements

### Requirement: Title and description
Every page SHALL have a unique `title` of at most 60 characters ending with "Caïssio" and a unique meta description of 120 to 160 characters, in the page language. The home page title SHALL contain, within its first 40 characters, the language's search phrase for the app: "ouvertures d'échecs" (fr), "Chess Opening" (en), "aperturas de ajedrez" (es), "aberturas de xadrez" (pt-BR), "Schacheröffnungen" (de).

#### Scenario: Home title in English
- **WHEN** `/en/` renders
- **THEN** its title is "Chess Opening Trainer with Spaced Repetition | Caïssio" or another title of at most 60 characters that contains "Chess Opening" within its first 40 characters and ends with "Caïssio"

#### Scenario: Home title in French
- **WHEN** `/` renders
- **THEN** its title is "Apprendre ses ouvertures d'échecs, pour de bon | Caïssio" or another title of at most 60 characters that contains "ouvertures d'échecs" within its first 40 characters and ends with "Caïssio"

#### Scenario: Home title in German
- **WHEN** `/de/` renders
- **THEN** its title is at most 60 characters, contains "Schacheröffnungen" within its first 40 characters and ends with "Caïssio"

### Requirement: Canonical and hreflang
Every page SHALL declare an absolute canonical URL on `https://caissio.app` with a trailing slash, and `link rel="alternate" hreflang` entries for each language version that exists (`fr`, `en`, `es`, `pt-BR`, `de`) plus `x-default` pointing to the English version when one exists, and to the French version otherwise.

#### Scenario: Alternates of the home page
- **WHEN** `/es/` renders
- **THEN** it declares canonical `https://caissio.app/es/` and alternates for `/`, `/en/`, `/es/`, `/pt-br/`, `/de/` and `x-default` → `/en/`

#### Scenario: Article in two languages
- **GIVEN** an article written in French and English only
- **WHEN** its French version renders
- **THEN** it declares alternates for its French and English versions and `x-default` → its English version, and none for `es`, `pt-BR` or `de`

#### Scenario: Article in French only
- **GIVEN** an article written in French only
- **WHEN** it renders
- **THEN** it declares an alternate for its French version and `x-default` → its French version

#### Scenario: Translated paths
- **WHEN** `/a-propos/` renders
- **THEN** it declares alternates for `/a-propos/`, `/en/about/`, `/es/acerca-de/`, `/pt-br/sobre/`, `/de/ueber/` and `x-default` → `/en/about/`

#### Scenario: Sitemap agrees with the pages
- **WHEN** `/sitemap.xml` and its language sitemaps are read
- **THEN** each URL's `x-default` alternate is the same URL its page declares as `x-default`

#### Scenario: What's new has no German alternate
- **WHEN** `/en/whats-new/` renders
- **THEN** it declares alternates for the four languages the app ships notes in, and none for `de`

### Requirement: Keywords per language
Each language's home page SHALL cover, in its title, `h1`, subtitle, feature titles or FAQ, the launch plan's keywords translated: chess openings, opening repertoire, spaced repetition, FSRS, Stockfish, lichess, PGN.

#### Scenario: French keywords
- **WHEN** `/` renders
- **THEN** its visible text contains "ouvertures d'échecs", "répertoire", "répétition espacée", "Stockfish", "lichess" and "PGN"

#### Scenario: German keywords
- **WHEN** `/de/` renders
- **THEN** its visible text contains "Schacheröffnungen", "Eröffnungsrepertoire", "Spaced Repetition", "FSRS", "Stockfish", "lichess" and "PGN"

### Requirement: JavaScript budget
The JavaScript the home page downloads without interaction (entry module, module preloads and script prefetches) SHALL weigh at most 185 KB gzipped in each language, measured on the built output. The fifth language adds its route paths and content collections to the shared bundle, about 0.8 KB gzipped, which took the home pages just over the former 180 KB.

#### Scenario: JavaScript weight of a home page
- **GIVEN** the built output
- **WHEN** the JavaScript of `/`, `/en/`, `/es/`, `/pt-br/` and `/de/` is measured gzipped
- **THEN** each home page stays at or under 185 KB
