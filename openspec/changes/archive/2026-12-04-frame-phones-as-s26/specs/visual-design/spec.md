# Spec Delta

## MODIFIED Requirements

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
