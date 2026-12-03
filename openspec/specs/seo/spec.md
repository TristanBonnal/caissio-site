# seo Specification

## Purpose

Make every page of caissio.app rank and display well in search engines and social shares, so that searches for chess opening training lead to the Play Store page.

## Requirements

### Requirement: Prerendered HTML
Every page SHALL be served as complete prerendered HTML whose main content, headings and links are present without running JavaScript.

#### Scenario: Crawler without JavaScript
- **WHEN** the home page is fetched with JavaScript disabled
- **THEN** the hero, every feature section, the comparison, the plans and the FAQ text are in the HTML

### Requirement: Title and description
Every page SHALL have a unique `title` of at most 60 characters ending with "Caïssio" (the home page starting with it) and a unique meta description of 120 to 160 characters, in the page language.

#### Scenario: Home title in English
- **WHEN** `/en/` renders
- **THEN** its title is "Caïssio: Chess Opening Trainer with Spaced Repetition" or another title of at most 60 characters starting with "Caïssio"

### Requirement: Headings
Every page SHALL have exactly one `h1` and headings that do not skip a level.

#### Scenario: Feature headings
- **WHEN** the home page renders
- **THEN** each feature title is an `h2` or `h3` under the single `h1`

### Requirement: Canonical and hreflang
Every page SHALL declare an absolute canonical URL on `https://caissio.app` with a trailing slash, and `link rel="alternate" hreflang` entries for each language version that exists (`fr`, `en`, `es`, `pt-BR`) plus `x-default` pointing to the French version.

#### Scenario: Alternates of the home page
- **WHEN** `/es/` renders
- **THEN** it declares canonical `https://caissio.app/es/` and alternates for `/`, `/en/`, `/es/`, `/pt-br/` and `x-default` → `/`

#### Scenario: Article in two languages
- **GIVEN** an article written in French and English only
- **WHEN** its French version renders
- **THEN** it declares alternates for its French and English versions and `x-default` → its French version, and none for `es` or `pt-BR`

### Requirement: Structured data
The home page SHALL carry JSON-LD for `SoftwareApplication` (name, operating system Android, category EducationalApplication, offers for the free app and the three Pro plans, download URL to the Play Store), `Organization` with the logo, `WebSite`, and `FAQPage` matching the visible FAQ; articles SHALL carry `BlogPosting` and `BreadcrumbList`. No `aggregateRating` SHALL be published until real ratings exist.

#### Scenario: Rich results test
- **WHEN** the home page is run through Google's Rich Results Test
- **THEN** it reports a valid Software App item whose only issue is the optional `aggregateRating`, which this site does not publish before real ratings exist (the tool no longer reports FAQ items)

#### Scenario: Schema.org validation
- **WHEN** the home page's JSON-LD is run through the Schema.org validator
- **THEN** it reports the SoftwareApplication and the WebPage/FAQPage with no error or warning

### Requirement: Social previews
Every page SHALL have Open Graph and Twitter card tags with a 1200 × 630 px image in the page language: the home page uses an image built from the app's visual identity, articles an image showing their title.

#### Scenario: Article shared
- **WHEN** an article URL is shared on a social network
- **THEN** the preview shows the article's title, description and its own 1200 × 630 image

### Requirement: Sitemap and robots
The site SHALL publish `/sitemap.xml` listing every indexable page in every language with its hreflang alternates and last modification date, and `/robots.txt` allowing all crawlers and pointing to the sitemap; the 404 page and the `/privacy.html` compatibility page SHALL be excluded from the sitemap.

#### Scenario: New article
- **WHEN** an article is added and the site rebuilt
- **THEN** the sitemap lists it in each language it exists in

### Requirement: Images
Every content image SHALL have a localized `alt` text describing what the screen shows, explicit width and height, modern formats (AVIF or WebP with a fallback) and responsive sizes; images below the fold SHALL load lazily and the hero phone image SHALL load eagerly with high priority.

#### Scenario: Screenshot markup
- **WHEN** a feature screenshot renders
- **THEN** its `img` has `alt`, `width`, `height`, `loading="lazy"` and a `srcset`

### Requirement: Performance budgets
On a Lighthouse mobile run of the home page in each language, served from the built output, the site SHALL score at least 95 in Performance, Accessibility, Best Practices and SEO, with LCP under 2.0 s, CLS under 0.05 and TBT under 150 ms; the JavaScript the home page downloads without interaction (entry module, module preloads and script prefetches) SHALL weigh at most 180 KB gzipped.

#### Scenario: Lighthouse on /pt-br/
- **WHEN** Lighthouse runs on `/pt-br/` in mobile mode
- **THEN** every category scores 95 or more

#### Scenario: JavaScript weight of a home page
- **GIVEN** the built output
- **WHEN** the JavaScript of `/`, `/en/`, `/es/` and `/pt-br/` is measured gzipped
- **THEN** each home page stays at or under 180 KB

### Requirement: Keywords per language
Each language's home page SHALL cover, in its title, `h1`, subtitle, feature titles or FAQ, the launch plan's keywords translated: chess openings, opening repertoire, spaced repetition, FSRS, Stockfish, lichess, PGN.

#### Scenario: French keywords
- **WHEN** `/` renders
- **THEN** its visible text contains "ouvertures d'échecs", "répertoire", "répétition espacée", "Stockfish", "lichess" and "PGN"
