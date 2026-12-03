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
The site SHALL follow the system's `prefers-color-scheme`, with no flash of the wrong theme on load and no theme toggle.

#### Scenario: Dark system
- **GIVEN** the system is in dark mode
- **WHEN** a page loads
- **THEN** the first painted frame is already dark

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
App screenshots SHALL be shown inside a phone frame drawn by the site (rounded body, no brand-specific hardware), with the screenshot's status and navigation bars cut and no store caption.

#### Scenario: Feature screenshot
- **WHEN** a feature section renders
- **THEN** its screenshot sits in the site's phone frame, with no store caption baked into the image

### Requirement: Hero phone stays sharp
The hero phone SHALL stay as sharp as a static image of the same size when at rest, and SHALL neither blur nor flicker while it tilts toward the pointer or while its screens cross-fade.

#### Scenario: Pointer over the hero
- **GIVEN** a desktop browser with a mouse
- **WHEN** the pointer moves across the hero
- **THEN** the phone tilts smoothly, its screenshot text stays crisp and no screen flickers

#### Scenario: Phone at rest
- **WHEN** the pointer leaves the hero and the phone has settled
- **THEN** the screenshot renders as sharp as the same image without any transform

### Requirement: Scroll animations
Sections SHALL reveal on scroll with fades and translations of at most 24 px lasting 400 to 700 ms with ease-out, the phones SHALL drift with a gentle parallax of at most 40 px, and the hero phone SHALL animate a short loop of the app (a move played on the board or screens cross-fading) that never moves page content.

#### Scenario: Reveal
- **WHEN** a feature section enters the viewport
- **THEN** its text and phone fade and slide in within 700 ms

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
Animations SHALL run on transform and opacity only, SHALL NOT delay the first paint of text, and SHALL NOT block clicks or scrolling.

#### Scenario: Click during reveal
- **WHEN** a visitor clicks the Play Store badge while its section is still animating in
- **THEN** the link opens

### Requirement: Interaction states
Every link and button SHALL show hover (pointer devices only), pressed and keyboard focus states, the focus ring visible on both themes.

#### Scenario: Keyboard navigation
- **WHEN** a visitor tabs through the header
- **THEN** each focused element shows a visible ring
