## ADDED Requirements

### Requirement: Elo calculator search phrase
The English Elo calculator page `/en/tools/elo-calculator/` SHALL have a `title` and an `h1` that start with "FIDE rating calculator" (any capitalisation), a title of at most 60 characters including the site name suffix, and at least one occurrence of "FIDE rating calculator" or "FIDE ratings calculator" in its method text or common questions. Its URL SHALL not change.

#### Scenario: Title and heading
- **WHEN** `/en/tools/elo-calculator/` renders
- **THEN** its `title` starts with "FIDE rating calculator", is at most 60 characters long and ends with "Caïssio", and its single `h1` starts with "FIDE rating calculator"

#### Scenario: Phrase in the text
- **WHEN** a visitor reads the method text and the questions of `/en/tools/elo-calculator/`
- **THEN** the phrase "FIDE rating calculator" appears at least once outside the `h1`

#### Scenario: Other languages unchanged
- **WHEN** `/es/herramientas/calculadora-elo/` renders
- **THEN** its title still starts with "Calculadora Elo FIDE"
