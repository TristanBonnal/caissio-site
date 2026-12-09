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

#### Scenario: Descriptions of the live pages
- **WHEN** `/en/whats-new/`, `/en/blog/how-to-improve-at-chess/` and `/pt-br/blog/como-melhorar-no-xadrez/` render
- **THEN** each meta description has 120 to 160 characters

### Requirement: Images
Every content image SHALL have a localized `alt` text describing what the screen shows, explicit width and height, modern formats (AVIF or WebP with a fallback) and responsive sizes; images below the fold SHALL load lazily and the hero phone image SHALL load eagerly with high priority. A chess diagram SHALL have an `alt` text in the page language that names the opening and the moves leading to the position shown.

#### Scenario: Screenshot markup
- **WHEN** a feature screenshot renders
- **THEN** its `img` has `alt`, `width`, `height`, `loading="lazy"` and a `srcset`

#### Scenario: Diagram on the French openings hub
- **WHEN** `/ouvertures/` renders
- **THEN** the Caro-Kann entry's diagram has an `alt` that contains "Caro-Kann" and "1.e4 c6", and none of the hub's 12 diagrams has an empty `alt`

## ADDED Requirements

### Requirement: Description length check
The release build SHALL fail, naming the page and the length, on a page in the sitemap whose meta description is missing or outside 120 to 160 characters.

#### Scenario: Short description stops the build
- **GIVEN** an article whose meta description has 115 characters
- **WHEN** the release build runs its SEO check
- **THEN** the check fails and names the article's path and "115 characters"

### Requirement: One URL per page for crawlers
Links in the site's pages SHALL NOT point to URLs of the site that differ from another linked URL only by their query string, so that crawlers find each page at one address. The feedback form SHALL still learn which page the visitor came from.

#### Scenario: Feedback link in the footer
- **WHEN** any page renders, for example `/es/blog/`
- **THEN** its footer's feedback link points to `/es/feedback/` with no query string, and the built site holds no link to a URL containing `?from=`

#### Scenario: Source page still reported
- **GIVEN** a visitor reading `/es/blog/` who follows the footer's feedback link and sends a message
- **WHEN** the maintainer receives it
- **THEN** the e-mail states `/es/blog/` as the page the visitor came from
