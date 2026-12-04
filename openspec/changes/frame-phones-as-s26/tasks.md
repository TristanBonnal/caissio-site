# Tasks

## 1. Screens with bars

- [x] 1.1 Write a test first in `scripts/phone-screen.test.mjs` for the composition helper (output 1080 × 2340; top bar on the top-row colour, gesture area on the bottom-row colour; dark icons on a light edge, light icons on a dark edge) and see it fail with `npm test`
- [x] 1.2 Implement the helper and use it in `scripts/import-screens.mjs`; verify `npm test` passes and `npm run import:screens -- ../caissio` writes 1080 × 2340 phone screens in the four locales (themes unchanged)
- [x] 1.3 Compare one composed screen with a real screenshot of the S26 (`adb exec-out screencap -p`) and adjust the time, icons, camera and handle until they sit at the same places (2026-12-04: measured on a lock-screen capture of the S26, deleted after use: text from x 38, icons to x 1042, centred on y 63)

## 2. Frame

- [x] 2.1 Set `screenSizes` to 1080 × 2340 and rework `PhoneFrame.vue` (ratio, screen radius 84/1080 of its width, 3.3 % bezels, body radius, side keys); verify the hero and every feature phone in a browser at 320, 375, 768, 1024 and 1440 px in both themes, no overflow
- [x] 2.2 Keep the hero above the fold at 1440 × 900 and its reflection and floating cards placed on the taller phone; verify by screenshot

## 3. Checks

- [x] 3.1 Run `npm run check:sharpness` and `npm run check:budget` and keep both green
- [x] 3.2 Lint, typecheck and `nuxt generate` green; home checked in a browser at 375 px and 1440 px in the four languages, with no console error and no layout shift as images load
