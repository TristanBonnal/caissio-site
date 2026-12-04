# Spec Delta

## MODIFIED Requirements

### Requirement: Dark theme
The site SHALL follow the system's `prefers-color-scheme` until the visitor picks a theme with the theme toggle, and from then on SHALL show the theme they picked on every page, with no flash of the other theme on load. Without JavaScript the site SHALL follow the system.

#### Scenario: Dark system
- **GIVEN** the system is in dark mode and the visitor never used the toggle
- **WHEN** a page loads
- **THEN** the first painted frame is already dark

#### Scenario: Light chosen on a dark system
- **GIVEN** the system is in dark mode and the visitor switched the site to light
- **WHEN** they open another page or come back the next day
- **THEN** the first painted frame is already light

## ADDED Requirements

### Requirement: Theme toggle
The header SHALL show, on every page and at every width from 320 px, an icon button of at least 40 × 40 px that switches the site between light and dark at once: a moon while the site is light, a sun while it is dark, with a localized accessible name stating the theme it switches to.

#### Scenario: Switching to dark
- **GIVEN** a French page shown in light
- **WHEN** the visitor presses the toggle
- **THEN** the page turns dark without reloading, the button shows a sun and its accessible name reads "Passer en thème clair"

#### Scenario: Narrow phone
- **WHEN** a page renders at 320 px wide
- **THEN** the toggle is visible in the header and nothing overflows horizontally

### Requirement: Theme choice remembered on the device
The site SHALL remember the visitor's theme only in the browser's local storage, never in a cookie and never sent anywhere, and SHALL forget it when the visitor switches to the theme the system asks for, so that the site follows the system again.

#### Scenario: Back to the system's theme
- **GIVEN** the system is in light mode and the visitor had switched the site to dark
- **WHEN** they switch it back to light
- **THEN** no choice remains stored
- **AND** the site turns dark the next time the system does

#### Scenario: No cookie
- **WHEN** the visitor switches the theme
- **THEN** no cookie is set and no request is sent

### Requirement: Browser colour follows the theme
The browser's interface colour (`theme-color`) SHALL match the theme shown: #FBF2EB in light, #0B2230 in dark.

#### Scenario: Dark chosen on a light system
- **GIVEN** the system is in light mode
- **WHEN** the visitor switches the site to dark
- **THEN** the browser's interface colour becomes #0B2230
