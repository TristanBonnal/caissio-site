# Design

## Context

`scripts/import-screens.mjs` copies the app's store screens (1080 × 2070: the S26's 2340 px minus a 115 px status bar and the navigation area) into `public/screens/<locale>/`. `PhoneFrame.vue` draws a gradient body with 10 px padding and a 36 px-radius screen of ratio 800/1533; `AppScreen` serves each screenshot through `@nuxt/image` (AVIF/WebP, sizes `280px sm:300px`). The hero cross-fades three screens inside one frame and must stay pixel-sharp (`check:sharpness` compares the rendered hero screen with the source image at 1, 1.25 and 2 dppx).

Measured on the S26 (SM-S942B) with `adb shell wm size` and `dumpsys window`: 1080 × 2340 at 480 dpi, rounded corners of radius 84 px, a top cutout 64 px wide centred (x 508–572), status bar 115 px, navigation bar 144 px. The screenshots' top edges are #FDF9F5 and their bottom edges vary by screen (#FDF9F5, #FBF2EB, #F3DDD0).

## Goals / Non-Goals

**Goals:**
- The proportions and corners match the phone exactly; the bezels and buttons look right without claiming millimetre accuracy.
- The hero stays as sharp as today: one image per screen, no scaling beyond what `sizes` already does.

**Non-Goals:**
- A pixel copy of One UI's status bar: a clean, generic Android bar (time at the left, icons at the right) is enough.

## Decisions

### D1. Bars composed into each image at import, not drawn in HTML
The import step builds a 1080 × 2340 PNG per phone screen: a 115 px status bar on the screenshot's top-row colour (its most frequent colour), with the time "9:41" in Nunito SemiBold at x 40, Wi-Fi, signal and battery icons ending at x 1036 and centred on y 63 as on the phone, the camera as a 44 px dark circle at the top centre; the 2070 px screenshot; and a 155 px gesture area on its bottom-row colour with a 200 × 12 px handle. The bars are drawn with resvg from the app repo's Nunito TTF, so the time renders the same on any machine. Icons and the handle are ink (#0F3040 at 85 %) on light edges, light ink on dark ones, picked from the edge's luminance. Built from an SVG with `sharp`, so the bars are as sharp as the app and cross-fade with their screen.
- Rejected: drawing the bars in HTML around the `<img>`, which needs per-screen edge colours shipped to the page, adds DOM to every phone, and makes the hero cross-fade show the bars switching colour separately from the screen; and recapturing with the real bars, which the maintainer declined (changes to the app repo's renderer).

### D2. The frame from the measured screen, the body from the published size
The screen keeps `aspect-ratio: 1080 / 2340` and `border-radius: calc(84 / 1080 * 100%)` (as a percentage of its own width, so it holds at every size). The bezel is 3.2 % of the phone's width (3.45 % of the screen's), from the published body of 71.7 × 149.6 mm against an active area of about 67.1 × 145.3 mm (6.3 inches at 1080 × 2340), rounded down to whole pixels so that the screenshot never sits on a fraction of a pixel; sizes use container units of the phone's width, and the body radius is the screen's plus the bezel. Two thin bumps on the right edge stand for the volume and power keys. Colours stay the site's ink gradient, so the phone fits the Harbor palette in both themes.
- Rejected: a photo or vendor mockup of the S26, which brings Samsung's look, a licence question and a heavy image.

### D3. One image size for every phone screen
`screenSizes` gives 1080 × 2340 for every phone screen, so width and height attributes stay right and nothing shifts while images load. `themes` keeps 1080 × 940.

### D4. Hero height
At the same width the screen is 13 % taller. The hero phone keeps its width (sharpness depends on it). At 1440 × 900 it ends at 799 px, above the fold as the spec asks; at 1024 × 768, a size the spec does not set, it now ends 31 px below the fold (it fitted before).
- Rejected: narrowing the phone to keep today's height, which makes the app's text smaller and fuzzier.

## Risks / Trade-offs

- [The drawn "9:41" and icons look fake next to a real phone] → Kept small and generic, the same in every screenshot; checked side by side with the S26.
- [Bottom edge colours differ from the bar under a floating element of the screenshot] → The colour is sampled on the bottom row the app draws, so the bar continues what is there.
- [Heavier images] → 270 more rows of flat colour compress to almost nothing in AVIF/WebP; `check:budget` stays the judge.

## Migration Plan

Re-import the screens, commit the new images with the code. Rollback is a revert of both.
