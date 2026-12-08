## MODIFIED Requirements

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

## ADDED Requirements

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
