# legal-pages Specification

## Purpose

Publish the legal pages that the Play Store, French law and visitors expect, in every language, without breaking the privacy URL already declared to Google Play.

## Requirements

### Requirement: Privacy policy
The site SHALL publish the privacy policy at `/privacy/` under each language prefix, with the same commitments as the current `privacy.html` (no account, no data sent to the publisher, no ads, tracker or audience measurement, lichess and chess.com only when the user uses them, purchases handled by Google Play, permissions, children under 13), its last update date, and a section stating that the website itself sets no cookie and loads no third-party resource.

#### Scenario: Same content as before
- **WHEN** the French privacy policy renders
- **THEN** it contains every section of the previous `privacy.html` French text, plus the website section

### Requirement: Old privacy URL kept
`/privacy.html` SHALL remain a page that sends the visitor at once to `/privacy/` (immediate refresh, a visible link and a canonical to `/privacy/`), so that it works on any static server.

#### Scenario: Play Console link
- **WHEN** a browser or Google's review bot opens `https://caissio.app/privacy.html`
- **THEN** it ends on the French privacy policy

### Requirement: Legal notice
The site SHALL publish a legal notice at `/legal/` under each language prefix with the facts of the app's About screen: publisher and publication director Tristan Bonnal, the copyright line, the contact e-mail contact@caissio.app, the GNU GPL v3 license of the app and its written source offer, the piece set notice, and the not-affiliated sentence; the host section SHALL show only once a host is chosen.

#### Scenario: Publisher named
- **WHEN** the legal notice renders
- **THEN** it names Tristan Bonnal as publisher with the contact e-mail

#### Scenario: No host chosen yet
- **GIVEN** no host is configured
- **WHEN** the legal notice renders
- **THEN** it shows no host section and no placeholder text

### Requirement: Not found page
Any unknown URL SHALL answer with status 404 and a page in the language of its prefix (French when none), with a link to the home page and the Play Store badge, marked `noindex`.

#### Scenario: Unknown English URL
- **WHEN** a visitor opens `/en/does-not-exist/`
- **THEN** the server answers 404 and shows the English not-found page

### Requirement: Feedback data disclosed
The privacy policy's website section SHALL state, in each of the four languages, that the feedback form collects the subject, the message, the optional e-mail address, the language and the page sent from, that they are used only to read and answer the message, are e-mailed to the publisher, and are deleted from the server after 12 months.

#### Scenario: Privacy page in French
- **WHEN** a visitor opens `/privacy/`
- **THEN** the website section describes the feedback form's data and its 12-month deletion

### Requirement: Audience measurement disclosed
The privacy policy's website section SHALL state, in each of the four languages, that the site measures its audience with Matomo hosted on its own server, without cookies, with anonymised IP addresses and without any data shared, what is measured, that raw data is deleted after 13 months, and SHALL offer the switch that turns measurement off on this device.

#### Scenario: Privacy page in Spanish
- **WHEN** a visitor opens `/es/privacy/`
- **THEN** the website section describes the measurement and shows the switch to turn it off
