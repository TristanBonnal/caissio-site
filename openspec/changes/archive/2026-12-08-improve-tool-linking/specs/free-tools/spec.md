## ADDED Requirements

### Requirement: Tool page related links
Below its call to action, each tool page SHALL show a "related" list linking, in the page language, to every other tool page under its name and to the guide that goes with the tool: the guide on learning an opening for the quiz, on analysing your games for the finder, and on improving at chess for the training plan and the Elo calculator. The links SHALL be in the HTML without JavaScript.

#### Scenario: Quiz in English
- **WHEN** a visitor scrolls past the call to action of `/en/tools/which-chess-opening-to-play/`
- **THEN** they see links to `/en/tools/opening-name-finder/`, `/en/tools/chess-training-plan/`, `/en/tools/elo-calculator/` and `/en/blog/how-to-learn-a-chess-opening/`, and no link to the quiz itself

#### Scenario: Elo calculator in French without JavaScript
- **GIVEN** JavaScript is disabled
- **WHEN** a visitor opens `/outils/calcul-elo/`
- **THEN** the related list links to the three other French tool pages and to `/blog/progresser-aux-echecs/`

### Requirement: Tools linked from content
In every language, the main content of articles and opening pages SHALL link to each tool page: the guide on learning an opening and every opening page to the quiz, the guide on analysing your games to the finder, and the guide on improving at chess to the training plan and to the Elo calculator, each link in the sentence that raises the tool's question.

#### Scenario: Calculator from the German guide
- **WHEN** a reader of `/de/blog/besser-schach-spielen/` reaches the section on measuring progress over months
- **THEN** it links to `/de/tools/elo-rechner/` in the same tab

### Requirement: No orphan tool
Building the site SHALL fail, naming the tool and the language, when a tool page in some language is linked from no page's main content other than tool pages and the tools page; links in the header and the footer SHALL NOT count.

#### Scenario: Link removed from a guide
- **GIVEN** the Spanish guide on improving at chess no longer links to `/es/herramientas/calculadora-elo/`, and no other Spanish article or opening page does
- **WHEN** the site is built
- **THEN** the build fails with a message naming the Elo calculator and Spanish
