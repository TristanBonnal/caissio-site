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
Every page SHALL have a unique `title` of at most 60 characters ending with "Caïssio" and a unique meta description of 120 to 160 characters, in the page language. The home page title SHALL contain, within its first 40 characters, the language's search phrase for the app: "ouvertures d'échecs" (fr), "Chess Opening" (en), "aperturas de ajedrez" (es), "aberturas de xadrez" (pt-BR), "Schacheröffnungen" (de).

#### Scenario: Home title in English
- **WHEN** `/en/` renders
- **THEN** its title is "Chess Opening Trainer, Endgames & Game Analysis | Caïssio" or another title of at most 60 characters that contains "Chess Opening" within its first 40 characters and ends with "Caïssio"

#### Scenario: Home title in French
- **WHEN** `/` renders
- **THEN** its title is "Ouvertures d'échecs, finales et analyse de parties | Caïssio" or another title of at most 60 characters that contains "ouvertures d'échecs" within its first 40 characters and ends with "Caïssio"

#### Scenario: Home title in German
- **WHEN** `/de/` renders
- **THEN** its title is at most 60 characters, contains "Schacheröffnungen" within its first 40 characters and ends with "Caïssio"

#### Scenario: Descriptions of the live pages
- **WHEN** `/en/whats-new/`, `/en/blog/how-to-improve-at-chess/` and `/pt-br/blog/como-melhorar-no-xadrez/` render
- **THEN** each meta description has 120 to 160 characters

### Requirement: Headings
Every page SHALL have exactly one `h1` and headings that do not skip a level.

#### Scenario: Feature headings
- **WHEN** the home page renders
- **THEN** each feature title is an `h2` or `h3` under the single `h1`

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

### Requirement: Structured data
The home page SHALL carry JSON-LD for `SoftwareApplication` (name, operating system Android, category EducationalApplication, the app's four languages, its features and screenshots, offers for the free app and the three Pro plans, download URL to the Play Store), `Organization` with the logo, `WebSite`, and `FAQPage` matching the visible FAQ; articles SHALL carry `BlogPosting` and `BreadcrumbList`. No `aggregateRating` SHALL be published until real ratings exist.

#### Scenario: Rich results test
- **WHEN** the home page is run through Google's Rich Results Test
- **THEN** it reports a valid Software App item whose only issue is the optional `aggregateRating`, which this site does not publish before real ratings exist (the tool no longer reports FAQ items)

#### Scenario: Schema.org validation
- **WHEN** the home page's JSON-LD is run through the Schema.org validator
- **THEN** it reports the SoftwareApplication and the WebPage/FAQPage with no error or warning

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

### Requirement: Sitemap and robots
The site SHALL publish `/sitemap.xml` listing every indexable page in every language with its hreflang alternates and last modification date, and `/robots.txt` allowing all crawlers and pointing to the sitemap; the 404 page and the `/privacy.html` compatibility page SHALL be excluded from the sitemap.

#### Scenario: New article
- **WHEN** an article is added and the site rebuilt
- **THEN** the sitemap lists it in each language it exists in

### Requirement: Images
Every content image SHALL have a localized `alt` text describing what the screen shows, explicit width and height, modern formats (AVIF or WebP with a fallback) and responsive sizes; images below the fold SHALL load lazily and the hero phone image SHALL load eagerly with high priority. A chess diagram SHALL have an `alt` text in the page language that names the opening and the moves leading to the position shown.

#### Scenario: Screenshot markup
- **WHEN** a feature screenshot renders
- **THEN** its `img` has `alt`, `width`, `height`, `loading="lazy"` and a `srcset`

#### Scenario: Diagram on the French openings hub
- **WHEN** `/ouvertures/` renders
- **THEN** the Caro-Kann entry's diagram has an `alt` that contains "Caro-Kann" and "1.e4 c6", and none of the hub's 12 diagrams has an empty `alt`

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

### Requirement: Bing ownership verification
The site SHALL serve, at `https://caissio.app/BingSiteAuth.xml`, the verification file Bing Webmaster Tools issued for the maintainer's account (user code `1BD9589C4F1690ED2FCE459BEDEA428F`), unchanged, for as long as the site is registered there. The file SHALL NOT be listed in the sitemap.

#### Scenario: Bing checks ownership
- **WHEN** `https://caissio.app/BingSiteAuth.xml` is requested
- **THEN** it answers 200 with an XML document whose `user` element holds `1BD9589C4F1690ED2FCE459BEDEA428F`

#### Scenario: Not a page
- **WHEN** the sitemaps are read
- **THEN** none of them lists `/BingSiteAuth.xml`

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

### Requirement: Opening guide cluster links
In each language, the guide on learning an opening SHALL be linked from the main text of the home page, the openings hub, the tools page, the blog listing and every opening page. A link counts only inside a sentence of the main content: links in the header, the footer and navigation lists (such as an opening page's related list) do not count. Each link sits in a sentence about learning or keeping lines, never in a list of links.

#### Scenario: Opening page
- **WHEN** `/es/aperturas/defensa-francesa/` renders
- **THEN** the paragraph that introduces its chapters links to `/es/blog/como-aprender-una-apertura-de-ajedrez/`

#### Scenario: Home page
- **WHEN** `/de/` renders
- **THEN** the "learning" feature links to `/de/blog/schacheroeffnung-lernen/` in the same tab

### Requirement: Cluster and hub check
The release build SHALL fail, naming the page and the language, when a page listed in "Opening guide cluster links" has no link to the guide of its language in its main text outside navigation lists, and when the tools page or the blog listing of a language has no "where to start" section with at least two links.

#### Scenario: Link removed from an opening page
- **GIVEN** the Portuguese Caro-Kann page no longer links to `/pt-br/blog/como-aprender-uma-abertura-de-xadrez/` in its text, only in its related list
- **WHEN** the release build runs its SEO check
- **THEN** the check fails and names `/pt-br/aberturas/defesa-caro-kann/` and the guide

#### Scenario: Hub paragraph missing
- **GIVEN** the English tools page renders no "where to start" section
- **WHEN** the release build runs its SEO check
- **THEN** the check fails and names `/en/tools/`

### Requirement: Site name
On every page, the JSON-LD `WebSite` SHALL carry the name "Caïssio" and the `alternateName` "Caissio", so that search engines match the brand typed without its diaeresis and show the site under its own name.

#### Scenario: Home page
- **WHEN** the JSON-LD of `/` is read
- **THEN** its `WebSite` has `name` "Caïssio" and `alternateName` "Caissio"

#### Scenario: Article in German
- **WHEN** the JSON-LD of `/de/blog/schacheroeffnung-lernen/` is read
- **THEN** its `WebSite` has `alternateName` "Caissio"

### Requirement: Site name check
The release build SHALL fail, naming the page, on a page in the sitemap whose JSON-LD has no `WebSite` with `alternateName` "Caissio".

#### Scenario: Alternate name dropped
- **GIVEN** a build where the openings hub's `WebSite` has no `alternateName`
- **WHEN** the release build runs its SEO check
- **THEN** the check fails and names `/ouvertures/`
