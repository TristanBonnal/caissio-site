# Spec Delta

## MODIFIED Requirements

### Requirement: Social previews
Every page SHALL have Open Graph and Twitter card tags with a 1200 × 630 px image in the page language: the home page uses an image built from the app's visual identity, articles an image showing their title. Its `og:locale` SHALL name the page language with a territory, in Open Graph's `language_TERRITORY` form: `fr_FR`, `en_US`, `es_ES`, `pt_BR`, `de_DE`; one `og:locale:alternate` in the same form SHALL name each other language the page exists in.

#### Scenario: Article shared
- **WHEN** an article URL is shared on a social network
- **THEN** the preview shows the article's title, description and its own 1200 × 630 image

#### Scenario: Locale of a French page
- **WHEN** `/` renders
- **THEN** its `og:locale` is `fr_FR` and its `og:locale:alternate` values are `en_US`, `es_ES`, `pt_BR` and `de_DE`

#### Scenario: Locale of a page in fewer languages
- **GIVEN** `/en/whats-new/`, which exists in French, English, Spanish and Portuguese only
- **WHEN** it renders
- **THEN** its `og:locale` is `en_US`, its alternates are `fr_FR`, `es_ES` and `pt_BR`, and none is `de_DE`

#### Scenario: Malformed locale stops the build
- **GIVEN** a page whose `og:locale` is a bare language such as `fr`
- **WHEN** the release build runs its SEO check
- **THEN** the check fails and names the page

## ADDED Requirements

### Requirement: Single public copy
The site's pages SHALL be published at `https://caissio.app` only. The repository's GitHub Pages address (`https://tristanbonnal.github.io/caissio-site/`) SHALL serve no page other than the old privacy URL that released app versions open (see legal-pages, "Old privacy URL kept"); every other path there SHALL answer 404.

#### Scenario: Article source on GitHub Pages
- **WHEN** `https://tristanbonnal.github.io/caissio-site/content/blog/fr/fsrs-vs-sm-2.html` is requested
- **THEN** it answers 404

#### Scenario: Repository home on GitHub Pages
- **WHEN** `https://tristanbonnal.github.io/caissio-site/` is requested
- **THEN** it answers 404, not a rendering of the README

#### Scenario: Old privacy URL still answers
- **WHEN** `https://tristanbonnal.github.io/caissio-site/privacy.html` is requested
- **THEN** it answers 200 and sends the visitor at once to `https://caissio.app/privacy/`

### Requirement: Site icon
The site SHALL serve `/favicon.ico` with HTTP 200, holding the same drawing as `/favicon.svg` at 16, 32 and 48 px, and every page SHALL declare it as an icon beside the SVG one, so that browsers, crawlers and search results that ask for `/favicon.ico` get the Caïssio icon.

#### Scenario: Default favicon request
- **WHEN** `https://caissio.app/favicon.ico` is requested
- **THEN** it answers 200 with an ICO file whose largest image is 48 × 48 px

#### Scenario: Icons declared
- **WHEN** any page renders
- **THEN** its head declares `/favicon.ico` (sizes `48x48`) and `/favicon.svg` (type `image/svg+xml`) as icons
