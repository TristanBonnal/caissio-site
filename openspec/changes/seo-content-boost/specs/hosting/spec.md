## ADDED Requirements

### Requirement: Directory URLs only
A request whose path ends in `/index.html` SHALL answer a 301 redirect to the same path without `index.html`, query string kept, so that each page has one URL. The directory URL itself SHALL keep answering 200 with the page.

#### Scenario: Home page file
- **WHEN** a visitor opens `https://caissio.app/index.html`
- **THEN** they receive a 301 to `https://caissio.app/`, and `https://caissio.app/` answers 200

#### Scenario: Page in a language
- **WHEN** a visitor opens `https://caissio.app/en/blog/index.html?x=1`
- **THEN** they receive a 301 to `https://caissio.app/en/blog/?x=1`

#### Scenario: Other HTML files untouched
- **WHEN** a visitor opens `https://caissio.app/404.html` or `https://caissio.app/feedback/unavailable.html`
- **THEN** no redirect is sent
