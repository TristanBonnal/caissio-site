# blog Specification

## Purpose

Bring search traffic from chess players' questions about learning and remembering openings, through articles that lead to the app.

## Requirements

### Requirement: Blog listing
Each language SHALL have a blog listing at `/blog/` under its prefix, showing the articles that exist in that language, newest first, each with title, date, reading time, summary, and its cover image when the article has one.

#### Scenario: Listing in English
- **WHEN** a visitor opens `/en/blog/`
- **THEN** they see every English article, newest first

#### Scenario: Language with no article
- **GIVEN** a language with no article yet
- **WHEN** its blog listing opens
- **THEN** it says that articles are coming and links to the articles in English

### Requirement: Article page
An article SHALL live at `/blog/<slug>/` under its language prefix, with a localized slug, and show its title as `h1`, date, reading time, the body, a call-to-action card to the Play Store (campaign `blog-<slug>`) after the body, and links to the other articles.

#### Scenario: Reading an article
- **WHEN** a visitor reaches the end of an article
- **THEN** a card invites them to try Caïssio with a Play Store badge

### Requirement: Article translations linked
Translations of one article SHALL be linked to each other by a shared identifier, so that hreflang and the language switcher point to the same article.

#### Scenario: French and English versions
- **GIVEN** an article exists in French and English
- **WHEN** either version renders
- **THEN** it declares the other as its hreflang alternate

### Requirement: Article content rules
Articles SHALL be written in Markdown with front matter (title, description, date, optional updated date, optional cover, identifier), support tables, figures and chess diagrams as images, and every claim with a number SHALL cite its source (public study, benchmark or the app's simulation).

#### Scenario: Figure with source
- **WHEN** an article states a retention figure
- **THEN** the sentence or its caption names where the figure comes from

### Requirement: First article
The first article SHALL compare FSRS and SM-2 for learning chess openings: how each schedules a review, what the public FSRS benchmark measures, and why Caïssio replays whole variations, with figures from the app's own simulation; it SHALL be published in French and English at least.

#### Scenario: Published at launch
- **WHEN** the site goes live
- **THEN** `/blog/` and `/en/blog/` list the FSRS vs SM-2 article
