## ADDED Requirements

### Requirement: Footer tools list
Besides its links, the footer SHALL list every tool page by its name in the page language, under a heading that names and links to the tools page. On screens under 768 px wide the list SHALL sit below the footer's main links, never beside them.

#### Scenario: Each tool listed
- **WHEN** any page renders in German
- **THEN** its footer lists links to `/de/tools/welche-eroeffnung-spielen/`, `/de/tools/eroeffnung-finden/`, `/de/tools/trainingsplan/` and `/de/tools/elo-rechner/`, each under the tool's German name

#### Scenario: Phone width
- **GIVEN** a screen 375 px wide
- **WHEN** a visitor scrolls to the footer of `/en/`
- **THEN** the tools list sits below the main links and the page does not scroll sideways
