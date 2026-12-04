# Proposal

## Why

The phone frame around the app screenshots is generic: its screen is shaped like the screenshots, with their bars cut, so it reads as a long rounded card rather than a phone. The app is built and tested on a Samsung Galaxy S26, and a frame with that phone's real proportions, its punch-hole camera and its bars makes every screenshot look like the app running on a real phone.

## What Changes

- Every phone on the site (hero and feature sections) takes the Galaxy S26's screen proportions, measured on the maintainer's phone: 1080 × 2340 px, corners of 84 px at that scale, and thin even bezels.
- The screen shows, around the app's screenshot, a status bar (the time, the network and battery icons, the punch-hole camera at the top centre) and the gesture bar at the bottom, as on the phone. Their background matches the screenshot's own top and bottom edges, so the app looks full-screen.
- The frame stays unbranded: no logo, no model name, only the side buttons every phone has.
- The screenshots themselves are unchanged (still rendered by the app's store renderer); the bars are added at import.

Out of scope: real status bars captured from the phone (would need changes to the app's screenshot renderer), the themes fan (it is not inside a phone), dark variants of the screenshots, and other phone models.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `visual-design`: "Phone mockups" now asks for the S26's proportions with a drawn status bar, camera and gesture bar, instead of a generic frame with the bars cut.

## Impact

- `scripts/import-screens.mjs`: composes each phone screenshot into a 1080 × 2340 image with the drawn bars; images in `public/screens/*/` re-imported in the four languages.
- `app/components/PhoneFrame.vue`: S26 aspect ratio, screen corner radius, bezels and side buttons.
- `app/utils/siteContent.ts`: phone screen size 1080 × 2340.
- The hero phone grows taller by about 13 % at the same width: the hero must still fit above the fold at 1440 × 900, and `check:sharpness` and `check:budget` must stay green.
