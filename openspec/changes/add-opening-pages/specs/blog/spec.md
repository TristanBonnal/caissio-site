# Spec Delta

## MODIFIED Requirements

### Requirement: Guide article form
Each guide SHALL run 1,000 to 2,000 words, have a slug in its language, show at least one board diagram where a position is discussed, link to the two other guides and to the FSRS article in the same language, and end with the Play Store card. The guide on learning an opening SHALL also link to the openings hub in its language, where it discusses choosing lines.

#### Scenario: Spanish opening guide
- **WHEN** a visitor opens `/es/blog/como-aprender-una-apertura-de-ajedrez/`
- **THEN** they read the Spanish guide, with its diagrams, links to the two other guides and the Caïssio card at the end

#### Scenario: Language switch on a guide
- **GIVEN** a visitor reading the English analysis guide
- **WHEN** they switch to Portuguese
- **THEN** they land on the Portuguese analysis guide, not on the blog listing

#### Scenario: Opening guide leads to the hub
- **WHEN** a visitor reads the French guide on learning an opening
- **THEN** its section on choosing lines links to `/ouvertures/`
