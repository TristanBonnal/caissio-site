# Spec Delta

## MODIFIED Requirements

### Requirement: What's new page
Each language whose notes the app ships (French, English, Spanish, Portuguese) SHALL have a page at `/whats-new/` under its prefix, titled "Nouveautés", "What's new", "Novedades" or "Novidades", listing every imported version newest first, each with its version number, its release date in the language's date format and its points as a list; the newest version SHALL be marked as the latest, and the page SHALL end with a Play Store call to action (campaign `whats-new`).

#### Scenario: Latest version on top
- **WHEN** a visitor opens `/whats-new/`
- **THEN** the first entry is version 1.0.11, dated 2 décembre 2026, marked as the latest version, with its three points in French

#### Scenario: Portuguese page
- **WHEN** a visitor opens `/pt-br/whats-new/`
- **THEN** every version's points are in Portuguese and dates follow the Brazilian format

## ADDED Requirements

### Requirement: No German What's new
The site SHALL publish no What's new page in German, since the app ships no German notes; links to What's new on German pages SHALL lead to the English page.

#### Scenario: From a German page
- **WHEN** a visitor follows the What's new link in the footer of `/de/`
- **THEN** they land on `/en/whats-new/`, and `/de/whats-new/` answers 404
