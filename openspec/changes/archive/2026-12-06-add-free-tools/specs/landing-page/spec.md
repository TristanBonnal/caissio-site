# Spec Delta

## MODIFIED Requirements

### Requirement: Footer
The footer SHALL show the logo, the Play Store badge, the language switcher, links to the openings hub, the tools page, the blog, the What's new page, the About page, the feedback page, the privacy policy and the legal notice, the copyright line, and the sentence "Caïssio is not affiliated with lichess.org or Chess.com" localized.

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

#### Scenario: Tools link
- **WHEN** any page renders in Spanish
- **THEN** its footer links to `/es/herramientas/`
