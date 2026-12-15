## ADDED Requirements

### Requirement: Comparison title search phrase
The comparison article's `title` and `h1` SHALL contain, in each language, the "best apps to learn chess openings" phrase as searchers write it in that language (case ignored), in a title of at most 60 characters including the site name suffix.

#### Scenario: English title
- **WHEN** `/en/blog/chess-opening-trainer-apps/` renders
- **THEN** its `title` and its single `h1` contain "best apps to learn chess openings", and the title is at most 60 characters long and ends with "Caïssio"

#### Scenario: French, Spanish and Portuguese titles
- **WHEN** the French, Spanish and Portuguese articles render
- **THEN** their titles contain "meilleures applis pour apprendre ses ouvertures", "mejores apps para aprender aperturas de ajedrez" and "melhores apps para aprender aberturas de xadrez" respectively, each at most 60 characters long

#### Scenario: German title
- **WHEN** `/de/blog/eroeffnungstrainer-apps/` renders
- **THEN** its `title` contains "besten Apps" and "Schacheröffnungen" and is at most 60 characters long

### Requirement: Comparison retitled in place
Retitling the comparison article SHALL keep its five URLs, without redirect, and SHALL leave its `updated` date unchanged, since that date records when its facts were last checked.

#### Scenario: URLs kept
- **WHEN** a visitor opens `/blog/applis-pour-apprendre-ses-ouvertures/`
- **THEN** the article is served at that URL with status 200, without a redirect, and still shows the date its facts were last checked
