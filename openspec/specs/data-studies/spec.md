# data-studies Specification

## Purpose

Publish studies built from public chess game data, with methods anyone can check and figures anyone can reuse, so that players, writers and answer engines have reliable numbers to quote and a reason to link to the site.

## Requirements

### Requirement: Opening depth study
The blog SHALL publish, in French, English, Spanish and Portuguese, linked as translations, a study of how far games follow the theory strong players play, by rating band and time control (blitz, rapid, classical), how the player who leaves it first scores against an opponent of the same level, and which openings are most played and how they score at each level.

#### Scenario: Study in the listing
- **WHEN** a visitor opens the blog listing in any of the four languages
- **THEN** the study is listed in that language

### Requirement: Methods stated
Each study SHALL have a methods section giving the data source and its license, the month of games used, the number of games after filters, every filter, every definition (rating band, time control, the book, leaving the book, same level), the statistical treatment, and its limits, including that its figures show correlations and not causes.

#### Scenario: Reading the methods
- **WHEN** a reader looks up how "leaving the book" is defined
- **THEN** the methods section defines it precisely enough to recompute it from the named month

### Requirement: Charts readable without JavaScript
Each chart SHALL be an SVG image rendered at build time from the study's aggregates, with an alt text stating its main finding, and SHALL be followed by a table of the numbers it shows; the page SHALL load no chart library.

#### Scenario: JavaScript disabled
- **GIVEN** JavaScript is disabled
- **WHEN** a reader opens the study
- **THEN** every chart and every table of numbers shows

### Requirement: Reproducible figures
Every number in a study SHALL come from its committed aggregates file, which a script in the repository rebuilds from the named month of the lichess database; running the script twice on the same month SHALL produce the same file.

#### Scenario: Rebuilding the study
- **GIVEN** the month named in the methods
- **WHEN** the documented command runs twice on it
- **THEN** both runs produce aggregates identical to the committed file

### Requirement: Aggregates only
A study SHALL publish only aggregates: no username, game identifier, single game or move list from a real game, and no figure computed from fewer than 2,000 games; a table cell below that count SHALL read "too few games".

#### Scenario: Thin cell
- **GIVEN** classical games between players rated 2400 and above number fewer than 2,000 in the sample
- **WHEN** the study's table renders
- **THEN** that cell reads "too few games" in the page language

### Requirement: Downloadable figures
Each study SHALL offer its aggregated figures as CSV files at stable URLs under `/data/`, licensed CC BY 4.0, with the license and the credit to the source database stated next to the links and in the files' first lines.

#### Scenario: Download
- **WHEN** a reader follows a study's CSV link
- **THEN** a CSV file downloads from `caissio.app/data/`, whose first lines name the CC BY 4.0 license and the lichess database

### Requirement: Study structured data
Each study SHALL carry, besides the blog's article data, JSON-LD for a `Dataset` with name, description, license CC BY 4.0, the maintainer as creator, the month covered, each CSV file as a distribution, and the lichess database as its source.

#### Scenario: Dataset data
- **WHEN** the JSON-LD of the English study is read
- **THEN** it holds a `Dataset` whose license is CC BY 4.0 and whose distributions are the study's CSV files

### Requirement: Yearly edition
A study SHALL be renewed at least once a year on a newer month, at the same URL, with its updated date, its new month in the methods, and new CSV files beside the previous edition's, which stay available.

#### Scenario: New edition
- **GIVEN** the study rebuilt on a month one year later
- **WHEN** it is published
- **THEN** its URL is unchanged, it shows the updated date and the new month, and the previous CSV files still download
