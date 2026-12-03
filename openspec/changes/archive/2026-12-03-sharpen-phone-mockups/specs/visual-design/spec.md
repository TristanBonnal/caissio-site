# Spec Delta

## MODIFIED Requirements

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
