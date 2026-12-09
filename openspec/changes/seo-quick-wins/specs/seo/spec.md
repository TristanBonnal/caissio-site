## ADDED Requirements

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
