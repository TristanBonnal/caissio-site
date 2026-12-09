## ADDED Requirements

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
