# Spec Delta

## ADDED Requirements

### Requirement: Server logs disclosed
The privacy policy's website section SHALL state, in each of the four languages, that the server records visits with an anonymised IP address, without cookies or identifiers, and deletes these records after 7 days.

#### Scenario: Server logs disclosed
- **WHEN** the privacy policy renders in any of the four languages
- **THEN** its website section states that the server records visits with an anonymised IP address and deletes them after 7 days

## MODIFIED Requirements

### Requirement: Old privacy URL kept
`/privacy.html` SHALL remain a page that sends the visitor at once to `/privacy/` (immediate refresh, a visible link and a canonical to `/privacy/`), so that it works on any static server; on the production server it SHALL answer a 301 redirect to `/privacy/`. The former GitHub Pages URL `https://tristanbonnal.github.io/caissio-site/privacy.html`, hard-coded in released app versions, SHALL keep answering and send the visitor to `https://caissio.app/privacy/`.

#### Scenario: Play Console link
- **WHEN** a browser or Google's review bot opens `https://caissio.app/privacy.html`
- **THEN** it receives a 301 to `https://caissio.app/privacy/` and ends on the French privacy policy

#### Scenario: Link from a released app
- **WHEN** a user taps the privacy link in an app version that still points to `https://tristanbonnal.github.io/caissio-site/privacy.html`
- **THEN** the page answers and sends them at once to `https://caissio.app/privacy/`, with a visible link to it

### Requirement: Legal notice
The site SHALL publish a legal notice at `/legal/` under each language prefix with the facts of the app's About screen: publisher and publication director Tristan Bonnal, the copyright line, the contact e-mail bonnal.tristan91@gmail.com, the GNU GPL v3 license of the app and its written source offer, the piece set notice, and the not-affiliated sentence; the host section SHALL show only once a host is chosen, and then SHALL give the host's name, postal address and phone number.

#### Scenario: Publisher named
- **WHEN** the legal notice renders
- **THEN** it names Tristan Bonnal as publisher with the contact e-mail

#### Scenario: No host chosen yet
- **GIVEN** no host is configured
- **WHEN** the legal notice renders
- **THEN** it shows no host section and no placeholder text

#### Scenario: Host configured
- **GIVEN** host details with name, address and phone
- **WHEN** the legal notice renders in any of the four languages
- **THEN** its host section shows the name, the postal address and the phone number
