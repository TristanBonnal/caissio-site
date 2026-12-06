# Spec Delta

## MODIFIED Requirements

### Requirement: Play Store link
Every Google Play call to action SHALL link to `https://play.google.com/store/apps/details?id=fr.tristan.caissio` with the `hl` parameter set to the page language and a `referrer` naming the placement (`utm_source=caissio.app&utm_medium=site&utm_campaign=<placement>`, followed by `&utm_content=<key>` when the call to action is about one ready-made repertoire, `<key>` being its key in the app), open in the same tab, and use Google's official badge in the page language.

#### Scenario: Hero badge on the Spanish page
- **WHEN** a visitor taps the hero badge on `/es/`
- **THEN** the browser opens the Caïssio Play Store page with `hl=es` and a referrer whose campaign is `hero`

#### Scenario: Badge about one repertoire
- **WHEN** a visitor taps the badge of the card on the English Slav Defense page
- **THEN** the referrer reads `utm_source=caissio.app&utm_medium=site&utm_campaign=opening-slav&utm_content=slav`

### Requirement: Header menu
On screens 1024 px wide or more, the header SHALL show a menu linking, in this order, to the features, the Free/Pro comparison, the FAQ, the openings hub, the blog and the What's new page, in the visitor's language.

#### Scenario: What's new in the header
- **WHEN** a visitor opens any Spanish page on a 1440 px screen
- **THEN** the header menu ends with "Novedades", linking to `/es/whats-new/`

#### Scenario: Openings in the header
- **WHEN** a visitor opens any French page on a 1024 px screen
- **THEN** the header menu shows "Ouvertures" before "Blog", linking to `/ouvertures/`, and the menu fits on one line next to the logo and the download button

### Requirement: Footer
The footer SHALL show the logo, the Play Store badge, the language switcher, links to the openings hub, the blog, the What's new page, the About page, the feedback page, the privacy policy and the legal notice, the copyright line, and the sentence "Caïssio is not affiliated with lichess.org or Chess.com" localized.

#### Scenario: Not-affiliated mention
- **WHEN** any page renders
- **THEN** its footer contains the localized not-affiliated sentence

#### Scenario: What's new link
- **WHEN** any page renders in Spanish
- **THEN** its footer links to `/es/whats-new/` with the label "Novedades"

#### Scenario: Feedback link
- **WHEN** any page renders in Portuguese
- **THEN** its footer links to `/pt-br/feedback/`

#### Scenario: About link
- **WHEN** any page renders in French
- **THEN** its footer links to `/a-propos/` with the label "À propos"

#### Scenario: Openings link
- **WHEN** any page renders in Portuguese
- **THEN** its footer links to `/pt-br/aberturas/`

## ADDED Requirements

### Requirement: Ready-made repertoires lead to their pages
The home page's ready-made repertoires section SHALL link each opening it names to its opening page and end with a link to the openings hub, in the page language.

#### Scenario: Caro-Kann named on the home page
- **WHEN** a visitor taps "Caro-Kann" in the ready-made repertoires section of `/en/`
- **THEN** they land on `/en/openings/caro-kann-defense/`

#### Scenario: Link to the hub
- **WHEN** the ready-made repertoires section renders on `/`
- **THEN** it ends with a link to `/ouvertures/`
