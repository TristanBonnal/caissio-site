# Spec Delta

## ADDED Requirements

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

## MODIFIED Requirements

### Requirement: Motion never blocks
Animations SHALL run on transform and opacity. The only exceptions are paint-only effects on small decorative elements: a stroke drawing, a light that follows the pointer, and digits counting in fixed-width figures. These SHALL NOT shift layout (cumulative layout shift stays below 0.05). No animation SHALL delay the first paint of text or block clicks or scrolling.

#### Scenario: Click during reveal
- **WHEN** a visitor clicks the Play Store badge while its section is still animating in
- **THEN** the link opens

#### Scenario: Paint-only effects do not shift layout
- **WHEN** figures count, check marks draw or a spotlight follows the pointer
- **THEN** no surrounding element moves, and the page's cumulative layout shift stays below 0.05
