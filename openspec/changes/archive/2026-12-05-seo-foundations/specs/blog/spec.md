# Spec Delta

## MODIFIED Requirements

### Requirement: Blog listing
Each language SHALL have a blog listing at `/blog/` under its prefix, showing the articles that exist in that language, newest first, each with title, date, reading time, summary, and its cover image when the article has one. The listing's `h1`, title and introduction SHALL present the blog as guides to improve at chess (openings, game analysis, training), not as opening study alone; the menu label stays "Blog".

#### Scenario: Listing in English
- **WHEN** a visitor opens `/en/blog/`
- **THEN** they see every English article, newest first

#### Scenario: Language with no article
- **GIVEN** a language with no article yet
- **WHEN** its blog listing opens
- **THEN** it says that articles are coming and links to the articles in English

#### Scenario: Listing heading names the subject
- **WHEN** the blog listing renders in French, English, Spanish or Portuguese
- **THEN** its `h1` and title contain "progresser aux échecs", "improve at chess", "mejorar en ajedrez" or "melhorar no xadrez" respectively, and its `h1` is not the bare word "Blog"

### Requirement: Article page
An article SHALL live at `/blog/<slug>/` under its language prefix, with a localized slug, and show its title as `h1`, a byline naming its author and linking to the author section of the About page in the same language, date, reading time, its key points box, the body, a call-to-action card to the Play Store (campaign `blog-<slug>`) after the body, and links to the other articles.

#### Scenario: Reading an article
- **WHEN** a visitor reaches the end of an article
- **THEN** a card invites them to try Caïssio with a Play Store badge

#### Scenario: Byline
- **WHEN** a visitor opens `/pt-br/blog/como-melhorar-no-xadrez/`
- **THEN** a byline under the title names Tristan Bonnal and links to `/pt-br/sobre/#autor`

#### Scenario: Key points before the body
- **WHEN** a visitor opens any article
- **THEN** a box labelled "L'essentiel", "Key points", "Lo esencial" or "O essencial" (by language) lists the article's key points between the date line and the first paragraph of the body, and it is in the HTML without JavaScript

### Requirement: Article content rules
Articles SHALL be written in Markdown with front matter (title, description, date, optional updated date, optional cover, identifier, and 3 to 5 key points of at most 160 characters each that together answer the title's question), support tables, figures and chess diagrams as images, and every claim with a number SHALL cite its source (public study, benchmark or the app's simulation).

#### Scenario: Figure with source
- **WHEN** an article states a retention figure
- **THEN** the sentence or its caption names where the figure comes from

#### Scenario: Missing key points
- **GIVEN** an article whose front matter has no key points, fewer than 3, more than 5, or one longer than 160 characters
- **WHEN** the content check runs
- **THEN** it fails and names the article
