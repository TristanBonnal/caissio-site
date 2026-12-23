# landing-page Specification

## Purpose

Turn a visitor into a Caïssio install: say what the app does, prove it with real screens, show what is free and what Pro adds, and keep the Play Store button within reach on every scroll position.

## Requirements

### Requirement: Section order
The home page SHALL show, in this order: header, hero, a short trust strip, the feature sections, the Free/Pro comparison with the plans, the FAQ, a final call to action, and the footer.

#### Scenario: Visitor scrolls the whole page
- **WHEN** a visitor scrolls the home page from top to bottom
- **THEN** they meet the hero, trust strip, features, comparison and plans, FAQ, final call to action and footer in that order

### Requirement: Hero
The hero SHALL show one `h1` stating the benefit and naming the app's three uses, openings, endgames and the user's own games (French: "Apprenez vos ouvertures d'échecs, vos finales, et comprenez vos parties", or the localized equivalent), a subtitle of at most 160 characters naming whole variations, endgames and their return right before they are forgotten, the Google Play badge, the line "Free · No account · No ads · Offline" localized, and a phone showing the app's training screen.

#### Scenario: Above the fold on a phone
- **GIVEN** a 375 × 667 px viewport
- **WHEN** the home page loads
- **THEN** the `h1`, the subtitle and the Google Play badge are visible without scrolling

#### Scenario: Above the fold on a desktop
- **GIVEN** a 1440 × 900 px viewport
- **WHEN** the home page loads
- **THEN** the text sits on the left and the phone on the right, all visible without scrolling

### Requirement: Play Store link
Every Google Play call to action SHALL link to `https://play.google.com/store/apps/details?id=fr.tristan.caissio` with the `hl` parameter set to the page language and a `referrer` naming the placement (`utm_source=caissio.app&utm_medium=site&utm_campaign=<placement>`, followed by `&utm_content=<key>` when the call to action is about one ready-made repertoire, `<key>` being its key in the app), open in the same tab, and use Google's official badge in the page language.

#### Scenario: Hero badge on the Spanish page
- **WHEN** a visitor taps the hero badge on `/es/`
- **THEN** the browser opens the Caïssio Play Store page with `hl=es` and a referrer whose campaign is `hero`

#### Scenario: Badge about one repertoire
- **WHEN** a visitor taps the badge of the card on the English Slav Defense page
- **THEN** the referrer reads `utm_source=caissio.app&utm_medium=site&utm_campaign=opening-slav&utm_content=slav`

### Requirement: Download button always available
A Google Play download button SHALL be reachable without scrolling at every scroll position of every page: the sticky header holds a compact "Download" button on screens 768 px wide or more, and on narrower screens a bottom floating bar holds it, shown once the hero badge has left the viewport and hidden while the final call to action or the footer badge is visible. The floating bar SHALL NOT hide content (the page keeps room for it below).

#### Scenario: Scrolled past the hero on a desktop
- **GIVEN** a 1440 px wide viewport
- **WHEN** the hero badge scrolls out of view
- **THEN** the header's download button is visible and links to the Play Store with campaign `header`

#### Scenario: Scrolled past the hero on a phone
- **GIVEN** a 375 px wide viewport
- **WHEN** the hero badge scrolls out of view
- **THEN** a floating bar with the download button shows at the bottom and links to the Play Store with campaign `sticky`

#### Scenario: Other pages
- **WHEN** a visitor reads a blog article or a legal page
- **THEN** the download button is visible in the header or the floating bar

### Requirement: Trust strip
The trust strip SHALL state facts only, each checked against the app repo: FSRS-6 scheduling, 12 ready-made repertoires, 64 classic endgames, offline Stockfish, and no account and no tracker in the app, worded so that the "no tracker" fact clearly concerns the app. It SHALL NOT show ratings, download counts or reviews until real ones exist.

#### Scenario: No invented social proof
- **WHEN** the trust strip renders
- **THEN** it shows no star rating, review quote or install count

#### Scenario: App, not site
- **WHEN** the French trust strip renders
- **THEN** its "0" fact reads as the app having no account, ads or tracker

### Requirement: Feature sections
The page SHALL present these features, each with a benefit title and at most 3 short sentences or 4 bullets: FSRS training on whole variations; synced games counting as reviews; learning by demo then from memory; repertoire and PGN/lichess import; 12 ready-made repertoires; endgames; game sync and analysis; errors by theme and their training; tools (position scanner, position editor, playing on); explorer and offline Stockfish; memory stats; 16 themes; offline and private.

#### Scenario: Screenshot language
- **GIVEN** a feature has a screenshot captured in the page language
- **WHEN** the page renders
- **THEN** that screenshot is shown, and the English one otherwise

#### Scenario: Pro feature marked
- **WHEN** a feature section describes something that is Pro in the app
- **THEN** the section carries a "Pro" tag

#### Scenario: Games counting as reviews
- **WHEN** a visitor reads the section after the daily training
- **THEN** it says that synced lichess and chess.com games update the review schedule: a repertoire move found in a game counts as reviewed, a move where the player left the repertoire comes back in the next session
- **AND** it carries no "Pro" tag

#### Scenario: Themes as in the app
- **WHEN** the themes section renders
- **THEN** it says 16 themes, 9 soft and 7 frosted glass (the app's own group names), each light or dark

### Requirement: Free and Pro comparison
The page SHALL show a comparison of Free and Pro whose lines match the app's rules: free daily review and learning (100 moves of each a day), repertoires, imports, explorer, position scanner and editor, learning stats, game analysis, synced games counting as reviews, all boards and pieces, 4 themes; Pro lifts these limits and adds game stats, moves forgotten in games, preparation, analyses' summary, hard variations and moves, repertoire audit, play against Stockfish and 12 more themes.

#### Scenario: Daily training stays free
- **WHEN** a visitor reads the comparison
- **THEN** the Free column shows daily training as included, with its daily limit stated

#### Scenario: Games feeding the schedule are free
- **WHEN** a visitor reads the comparison
- **THEN** the line for synced games counting as reviews is included in both columns

### Requirement: Plans and prices
The plans block SHALL show three plans: yearly at €19.99 with a 7-day free trial, highlighted and marked with its saving against twelve monthly payments (58 %), monthly at €3.99, and lifetime at €49.99 paid once; it SHALL say that prices are in euros VAT included, may differ by country and are charged by Google Play, and each plan SHALL lead to the Play Store.

#### Scenario: Yearly plan highlighted
- **WHEN** the plans render
- **THEN** the yearly plan is visually first, shows "7 days free" and "−58 %"

#### Scenario: Price format by language
- **WHEN** the plans render on `/en/`
- **THEN** prices read "€19.99", and on `/` they read "19,99 €"

### Requirement: FAQ
The page SHALL answer at least: what can be trained, is it free, what Pro adds and costs, is my data private, does it work offline, is there an iOS or web version (Android only for now), how lichess and chess.com are used, can I import my PGN, do my games count for my reviews, can a position be scanned, which languages. Each answer SHALL be collapsible and readable without JavaScript.

#### Scenario: JavaScript disabled
- **GIVEN** JavaScript is disabled
- **WHEN** a visitor opens a FAQ question
- **THEN** its answer expands

#### Scenario: Games and reviews
- **WHEN** a visitor opens "Do my games count for my reviews?" on `/en/`
- **THEN** the answer says that synced lichess and chess.com games (correspondence excluded) count for moves already learnt, and that this is free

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

### Requirement: Header menu
On screens 1024 px wide or more, the header SHALL show a menu linking, in this order, to the features, the Free/Pro comparison, the FAQ, the openings hub, the blog and the tools page, in the visitor's language. The comparison link SHALL read "Pro" in every language. The menu SHALL NOT link to the What's new page, which stays in the footer.

#### Scenario: Tools in the header
- **WHEN** a visitor opens any Spanish page on a 1440 px screen
- **THEN** the header menu ends with "Herramientas", linking to `/es/herramientas/`

#### Scenario: Tools label per language
- **WHEN** the header menu renders in French, English, Portuguese or German
- **THEN** its last link reads "Outils", "Tools", "Ferramentas" or "Tools" respectively

#### Scenario: Pro label
- **WHEN** a visitor opens any page in French, English, Spanish, Portuguese or German on a 1440 px screen
- **THEN** the second link of the header menu reads "Pro" and leads to the home page's Free/Pro comparison in that language

#### Scenario: What's new in the header
- **WHEN** a visitor opens `/en/` on a 1440 px screen
- **THEN** the header links nowhere to `/en/whats-new/`, and the footer still does

#### Scenario: Openings in the header
- **WHEN** a visitor opens any French page on a 1024 px screen
- **THEN** the header menu shows "Ouvertures" before "Blog", linking to `/ouvertures/`, and the menu fits on one line next to the logo and the download button

### Requirement: Ready-made repertoires lead to their pages
The home page's ready-made repertoires section SHALL link each opening it names to its opening page and end with a link to the openings hub, in the page language. Under the openings it SHALL name the app's two trap repertoires by their names in the app (in English for German), say that they are free and hold traps to set and traps to avoid, the most played on lichess, without linking them.

#### Scenario: Caro-Kann named on the home page
- **WHEN** a visitor taps "Caro-Kann" in the ready-made repertoires section of `/en/`
- **THEN** they land on `/en/openings/caro-kann-defense/`

#### Scenario: Link to the hub
- **WHEN** the ready-made repertoires section renders on `/`
- **THEN** it ends with a link to `/ouvertures/`

#### Scenario: Trap repertoires named
- **WHEN** the ready-made repertoires section renders on `/`
- **THEN** it names « Pièges avec les Blancs » and « Pièges avec les Noirs » as free, with traps to set and traps to avoid
- **AND** neither name is a link

### Requirement: Header menu on narrow screens
On screens narrower than 1024 px, the header SHALL show a menu button of at least 40 × 40 px, with a localized accessible name and an expanded or collapsed state, that opens a panel under the header listing the header menu's links in the same order and labels, each at least 44 px tall. The panel SHALL open on the first press even before the page's JavaScript has loaded.

#### Scenario: Opening the menu on a phone
- **GIVEN** a 375 px wide viewport on `/`
- **WHEN** the visitor presses the menu button
- **THEN** a panel shows Fonctionnalités, Pro, FAQ, Ouvertures, Blog and Outils, in that order, and the button is announced as expanded

#### Scenario: Tablet
- **WHEN** a page renders at 768 px wide
- **THEN** the header shows the menu button and the download button, and no inline menu

#### Scenario: Desktop
- **WHEN** a page renders at 1024 px wide or more
- **THEN** no menu button shows

#### Scenario: JavaScript not loaded yet
- **GIVEN** the page's JavaScript has not run
- **WHEN** the visitor presses the menu button
- **THEN** the panel opens and its links work

### Requirement: Closing the narrow-screen menu
The narrow-screen menu panel SHALL close when the visitor presses the menu button again, presses Escape, taps or clicks outside the panel, or follows one of its links, including a link to a section of the page they are on; on close by Escape, focus SHALL return to the menu button. While open, the panel SHALL stay above the page content and the floating download bar.

#### Scenario: Link to a section of the same page
- **GIVEN** the menu is open on `/en/` at 375 px
- **WHEN** the visitor taps "FAQ"
- **THEN** the page scrolls to the FAQ and the panel is closed

#### Scenario: Escape
- **GIVEN** the menu is open
- **WHEN** the visitor presses Escape
- **THEN** the panel closes and the menu button has keyboard focus

#### Scenario: Tap outside
- **GIVEN** the menu is open
- **WHEN** the visitor taps the page outside the panel
- **THEN** the panel closes

### Requirement: Header fits narrow phones
At every width from 320 px to 1023 px, the header SHALL show on one row the logo, the theme toggle, the language switcher and the menu button, with no horizontal overflow of the page.

#### Scenario: 320 px phone
- **WHEN** any page renders at 320 px wide in German, the language with the longest labels
- **THEN** the logo, theme toggle, language switcher and menu button are all visible on one row and the page does not scroll horizontally

### Requirement: Footer tools list
Besides its links, the footer SHALL list every tool page by its name in the page language, under a heading that names and links to the tools page. On screens under 768 px wide the list SHALL sit below the footer's main links, never beside them.

#### Scenario: Each tool listed
- **WHEN** any page renders in German
- **THEN** its footer lists links to `/de/tools/welche-eroeffnung-spielen/`, `/de/tools/eroeffnung-finden/`, `/de/tools/trainingsplan/` and `/de/tools/elo-rechner/`, each under the tool's German name

#### Scenario: Phone width
- **GIVEN** a screen 375 px wide
- **WHEN** a visitor scrolls to the footer of `/en/`
- **THEN** the tools list sits below the main links and the page does not scroll sideways

### Requirement: Endgames feature
The endgames section SHALL come right after the ready-made repertoires and before the game analysis, say 64 classic endings in 9 themes, each a lesson then played against the best defence judged by the tablebase and reviewed with spaced repetition, and show the app's screen of the Lucena lesson; its Pro bullet SHALL be the one saying that the 4 basic endgames are free and the 60 others Pro.

#### Scenario: Endgames after the ready-made repertoires
- **WHEN** a visitor scrolls the features of `/en/`
- **THEN** the endgames section comes right after the ready-made repertoires and before the game analysis
- **AND** it shows the app's screen of the Lucena lesson, with an alternative text describing it

#### Scenario: Free endgames stated
- **WHEN** a visitor reads the endgames section
- **THEN** one bullet says that the 4 basic endgames are free and the 60 others are Pro, and of the bullets only that one carries the "Pro" tag
- **AND** the section's kicker carries the "Pro" tag, as for every section holding a Pro bullet

#### Scenario: German page shows the English screen
- **WHEN** the endgames section renders on `/de/`
- **THEN** it shows the English capture of the Lucena lesson, with German text around it

### Requirement: Endgames in the comparison
The Free/Pro comparison SHALL hold an endgames line, after the themes line and before the lines only Pro includes, giving the 4 basic endgames in Free and all 64 in Pro, as the app's rules do.

#### Scenario: Endgames line
- **WHEN** a visitor reads the comparison on `/en/`
- **THEN** an endgames line reads "4 basic endgames" in the Free column and "All 64" in the Pro column

### Requirement: Errors feature
The errors section SHALL come right after the game analysis, say that the 30 kinds of errors in 4 themes and the user's own ones name the mistakes of analysed games, that the app shows the points they cost and has the positions before them replayed, and show the app's ranking of errors; the bullets on the figures and on the training SHALL carry the "Pro" tag, naming an error being free.

#### Scenario: Pro bullets
- **WHEN** a visitor reads the errors section of `/en/`
- **THEN** the bullets on the points lost and on the positions to replay carry the "Pro" tag, and the one on the kinds of mistakes does not

### Requirement: Tools feature
The tools section SHALL come right after the errors, present the position scanner, the position editor and playing on from the position against Stockfish or the moves of lichess players, and show the app's position editor. It SHALL say that the scanner reads a printed diagram or a screenshot, never that it reads a real board. Only the bullet on playing on SHALL carry the "Pro" tag.

#### Scenario: What the scanner reads
- **WHEN** a visitor reads the tools section or the FAQ answer on scanning
- **THEN** the scanner is said to read a photo of a printed diagram or a screenshot, on the phone
- **AND** the FAQ answer says that it does not read photos of a real board

### Requirement: Features lead to their guides
The learning, endgames and game analysis sections SHALL each end with a sentence linking the site's guide on their subject in the page language.

#### Scenario: Endgames guide
- **WHEN** a visitor follows the link ending the endgames section of `/`
- **THEN** they land on `/blog/finales-d-echecs-a-connaitre/`

### Requirement: Real screens only
Each feature section SHALL show a real app screenshot where one exists, and an icon card otherwise, never a fake screen.

#### Scenario: Section without a screen
- **WHEN** a feature has no screenshot of the app
- **THEN** its section shows an icon card
