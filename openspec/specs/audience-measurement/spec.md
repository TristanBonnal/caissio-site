# audience-measurement Specification

## Purpose

Know which pages, languages and buttons lead visitors to the Play Store, without cookies, consent banner or third party.

## Requirements

### Requirement: Consent-exempt measurement
The site SHALL measure its audience with a Matomo instance hosted on its own server and configured for the CNIL consent exemption: no cookie and no identifier stored in the browser, visitor IP addresses anonymised by two bytes before storage, no cross-site tracking or data sharing, and raw visit data deleted after 13 months.

#### Scenario: First visit
- **WHEN** a visitor opens any page for the first time
- **THEN** no cookie is set, no consent banner shows, and the measurement writes nothing to the browser's storage

### Requirement: What is measured
The site SHALL send one hit per page displayed (path, language, the referrer's origin only) and one event per press on a Play Store button, naming the button's position, the same placement as its Play Store campaign parameter (header, hero, sticky bar, plans, final call to action, footer, not-found page, blog article, and any later one); it SHALL send nothing else.

#### Scenario: Play Store press from the hero
- **WHEN** a visitor presses the hero's Play Store badge
- **THEN** one event "Play Store / hero" reaches the statistics server and the Play Store opens without delay

### Requirement: First-party and light
Measurement requests SHALL go to the site's own origin only, the code sending them SHALL weigh at most 2 KB gzipped, SHALL load after the page is interactive, and the home page budgets of the seo spec SHALL still hold.

#### Scenario: Network check
- **WHEN** the home page loads and a Play Store badge is pressed
- **THEN** every request goes to `caissio.app`, and the page's JavaScript stays within the seo spec's budget

### Requirement: Visitor opt-out
No measurement SHALL be sent when the browser sends Do Not Track or Global Privacy Control, or when the visitor has turned measurement off with the switch on the privacy policy page; the switch SHALL remember the choice on this device without a cookie and SHALL work in the four languages.

#### Scenario: Turned off
- **GIVEN** a visitor who turned measurement off on `/en/privacy/`
- **WHEN** they browse the site afterwards
- **THEN** no measurement request is sent

#### Scenario: Global Privacy Control
- **GIVEN** a browser sending Global Privacy Control
- **WHEN** it opens any page
- **THEN** no measurement request is sent

### Requirement: Production only
Measurement SHALL only be sent from `https://caissio.app`; development, local previews and any other host SHALL send nothing.

#### Scenario: Local preview
- **WHEN** the developer runs the preview command and browses the site
- **THEN** no measurement request is sent
