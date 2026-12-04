# visual-design Specification

## Purpose

Give the site the app's cosy, uncluttered identity, with motion that feels polished and alive without ever slowing reading, accessibility or performance.

## Requirements

### Requirement: Palette
The light theme SHALL use the app's Harbor palette: background #FBF2EB, surface #F3DDD0, soft #D99B7F, ink and accent #0F3040, highlight #A56F63; the dark theme SHALL derive from the same tones with a dark ink background; neither theme SHALL use pure white (#FFFFFF) or pure black (#000000).

#### Scenario: Light theme
- **GIVEN** the system is in light mode
- **WHEN** a page renders
- **THEN** its background is #FBF2EB and its body text #0F3040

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

### Requirement: Contrast
All text SHALL meet WCAG AA contrast (4.5:1, 3:1 for text of 24 px or more) and focus rings 3:1, in both themes.

#### Scenario: Muted text in dark mode
- **WHEN** muted text renders on a dark surface
- **THEN** its contrast ratio is at least 4.5:1

### Requirement: Typography
Titles SHALL use Lexend and text Nunito, self-hosted (no request to a font service), as WOFF2 subsets covering Latin and Latin Extended, with `font-display: swap` and metric-matched fallbacks so that swapping fonts shifts no layout.

#### Scenario: Font requests
- **WHEN** any page loads
- **THEN** every font is fetched from caissio.app and the page makes no request to another origin

### Requirement: Layout
The layout SHALL be designed mobile first and checked at 360, 375, 768, 1024 and 1440 px wide, with content at most 1200 px wide, cards at radius 24 px, buttons at radius 16 px, spacing on a 4 px grid and shadows tinted by the ink tone; no horizontal scroll at any width from 320 px.

#### Scenario: Narrow phone
- **GIVEN** a 320 px wide viewport
- **WHEN** any page renders
- **THEN** nothing overflows horizontally

### Requirement: Phone mockups
App screenshots SHALL be shown inside a phone frame drawn by the site with the Samsung Galaxy S26's screen proportions (1080 × 2340, screen corners of 84 px at that scale), even bezels and no logo or model name. The screen SHALL show a status bar with the time, network and battery icons and a centred punch-hole camera, the screenshot, then a gesture bar, both bars on the screenshot's edge colour, with no store caption.

#### Scenario: Feature screenshot
- **WHEN** a feature section renders
- **THEN** its screenshot sits in the site's phone frame, with no store caption baked into the image

#### Scenario: S26 proportions
- **WHEN** any phone on the site renders, at any width
- **THEN** its screen's width to height ratio is 1080 : 2340, its screen corners measure 84/1080 of the screen's width, and it shows the status bar with the camera at the top and the gesture bar at the bottom

#### Scenario: Bars blend with the app
- **GIVEN** a screenshot whose top edge is #FDF9F5
- **WHEN** it shows in a phone
- **THEN** the status bar behind the time and icons is #FDF9F5

### Requirement: Hero phone stays sharp
The hero phone and its screenshots SHALL never be rotated, scaled or moved by a fraction of a pixel, so that the screenshot renders as sharp as the same image without any transform at every moment, including while the pointer moves and while the screens cross-fade. On a device with a mouse and without reduced motion, the pointer's position over the hero SHALL move a soft light reflection across the phone's glass and shift each floating card by at most 12 px, eased over about 300 ms.

#### Scenario: Pointer over the hero
- **GIVEN** a desktop browser with a mouse
- **WHEN** the pointer moves across the hero
- **THEN** the reflection on the glass and the floating cards follow it smoothly, the phone itself does not move, and its screenshot is as sharp as the image without transform

#### Scenario: Phone at rest
- **WHEN** the pointer leaves the hero and the reflection has settled
- **THEN** the screenshot renders as sharp as the same image without any transform

#### Scenario: Cross-fade
- **WHEN** the hero screens cross-fade
- **THEN** no screen flickers and each screenshot stays as sharp as the image without transform

#### Scenario: Touch or reduced motion
- **GIVEN** a touch device, or a system asking for reduced motion
- **WHEN** the hero renders
- **THEN** no reflection or card follows the finger or pointer

### Requirement: Scroll animations
Sections SHALL reveal on scroll with fades and translations of at most 24 px lasting 400 to 700 ms with ease-out, ending without any transform; the soft shape behind each feature screenshot SHALL drift with a gentle parallax of at most 40 px while the screenshot itself stays still; and the hero phone SHALL animate a short loop of the app (screens cross-fading) that never moves page content.

#### Scenario: Reveal
- **WHEN** a feature section enters the viewport
- **THEN** its text and phone fade and slide in within 700 ms

#### Scenario: Parallax keeps screenshots sharp
- **WHEN** a visitor scrolls past a feature section
- **THEN** the shape behind its screenshot drifts, and the screenshot stays as sharp as the image without transform

#### Scenario: Content visible without JavaScript
- **GIVEN** JavaScript is disabled
- **WHEN** a page renders
- **THEN** every section is visible, with no element left hidden waiting for an animation

### Requirement: Reduced motion
With `prefers-reduced-motion: reduce`, the site SHALL replace reveals by instant display, stop parallax and loops, and keep only opacity transitions of at most 200 ms.

#### Scenario: Reduced motion
- **GIVEN** the system asks for reduced motion
- **WHEN** a visitor scrolls the home page
- **THEN** no element moves; sections appear without translation

### Requirement: Motion never blocks
Animations SHALL run on transform and opacity. The only exceptions are paint-only effects on small decorative elements: a stroke drawing, a light that follows the pointer, and digits counting in fixed-width figures. These SHALL NOT shift layout (cumulative layout shift stays below 0.05). No animation SHALL delay the first paint of text or block clicks or scrolling.

#### Scenario: Click during reveal
- **WHEN** a visitor clicks the Play Store badge while its section is still animating in
- **THEN** the link opens

#### Scenario: Paint-only effects do not shift layout
- **WHEN** figures count, check marks draw or a spotlight follows the pointer
- **THEN** no surrounding element moves, and the page's cumulative layout shift stays below 0.05

### Requirement: Interaction states
Every link and button SHALL show hover (pointer devices only), pressed and keyboard focus states, the focus ring visible on both themes.

#### Scenario: Keyboard navigation
- **WHEN** a visitor tabs through the header
- **THEN** each focused element shows a visible ring

### Requirement: Counting trust figures
On the home page, each trust-strip figure that is a whole number SHALL count to its value in 800 to 1200 ms with ease-out when it scrolls into view from below the fold: from zero up for values above zero, from 9 down for a zero. Other figures, such as "FSRS-6", SHALL stay still. Counting SHALL NOT change the width of its card, and assistive technologies SHALL get only the final value.

#### Scenario: Trust strip scrolled into view
- **GIVEN** a phone where the trust strip starts below the fold
- **WHEN** the visitor scrolls it into view
- **THEN** "12" and "4" count up, "0" counts down to zero, all within 1200 ms, and no card changes size

#### Scenario: Already visible
- **GIVEN** a figure already in the viewport when the page becomes interactive
- **WHEN** the page loads
- **THEN** it shows its final value without counting

#### Scenario: Screen reader
- **WHEN** a screen reader reads the trust strip during or after counting
- **THEN** it announces each final value once and no intermediate number

### Requirement: Memory card comes alive
The hero's memory card SHALL count its percentage up from 60 to its value and draw its curve from left to right in 800 to 1200 ms, once per page view: on a device with a mouse, the first time the pointer enters the hero; otherwise, when the card scrolls into view from below the fold. Without JavaScript, under reduced motion, or when neither happens, the card SHALL show its final value and full curve.

#### Scenario: Memory card on desktop
- **GIVEN** a desktop browser with a mouse
- **WHEN** the pointer enters the hero for the first time
- **THEN** the memory card counts from 60 % to 90 % and its curve draws from left to right, once

#### Scenario: Memory card on a phone
- **GIVEN** a phone where the memory card starts below the fold
- **WHEN** the visitor scrolls it into view
- **THEN** it counts up and draws its curve once

### Requirement: Playing starter board
The mini board of the starter-repertoires illustration SHALL play the moves 1.e4 e5 2.♘f3 ♘c6 3.♗b5 in a loop while at least half of it is in the viewport. Each move SHALL glide in 400 to 600 ms with a spring, moves SHALL be 1 s apart, and the board SHALL reset with a fade before each new loop. Without JavaScript or under reduced motion, the board SHALL show the position after 3.♗b5, still.

#### Scenario: Board in view
- **WHEN** the illustration scrolls into view
- **THEN** the pieces play the five moves one after the other, then the loop starts again

#### Scenario: Board leaves the viewport
- **WHEN** the visitor scrolls past the illustration
- **THEN** the loop pauses, and resumes when the board comes back into view

### Requirement: Drawn check marks
The check marks of each feature list and of the Free/Pro table SHALL draw from start to end in 300 to 400 ms, 60 to 80 ms apart, when their block reveals on scroll. Check marks in a block already visible when the page becomes interactive, shown without JavaScript, or shown under reduced motion SHALL appear complete at once.

#### Scenario: Feature list reveals
- **WHEN** a feature section scrolls into view
- **THEN** its check marks draw one after the other and all are complete within 1 s of the reveal

### Requirement: Pointer-reactive surfaces
On a device with a mouse and without reduced motion, a soft spotlight SHALL follow the pointer across the final call-to-action card, and each of the four privacy cards SHALL tilt toward the pointer by at most 8°, both eased with a spring settling in about 300 ms. When the pointer leaves, they SHALL return to rest, and at rest the cards SHALL have no transform. On touch devices or under reduced motion, neither SHALL react.

#### Scenario: Pointer over the call to action
- **GIVEN** a desktop browser with a mouse
- **WHEN** the pointer moves across the final call-to-action card
- **THEN** a soft light follows it, and the Play Store badge stays clickable

#### Scenario: Pointer over a privacy card
- **GIVEN** a desktop browser with a mouse
- **WHEN** the pointer moves over a privacy card
- **THEN** the card tilts toward it by at most 8°, and when the pointer leaves the card settles with no transform

#### Scenario: Touch device
- **GIVEN** a touch device
- **WHEN** the visitor taps the call-to-action card or a privacy card
- **THEN** no spotlight appears and no card tilts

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
