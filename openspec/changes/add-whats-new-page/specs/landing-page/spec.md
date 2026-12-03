# Spec Delta

## MODIFIED Requirements

### Requirement: Footer
The footer SHALL show the logo, the Play Store badge, the language switcher, links to the blog, the What's new page, the privacy policy and the legal notice, the copyright line, and the sentence "Caïssio is not affiliated with lichess.org or Chess.com" localized.

#### Scenario: Not-affiliated mention
- **WHEN** any page renders
- **THEN** its footer contains the localized not-affiliated sentence

#### Scenario: What's new link
- **WHEN** any page renders in Spanish
- **THEN** its footer links to `/es/whats-new/` with the label "Novedades"
