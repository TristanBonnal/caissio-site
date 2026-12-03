# Proposal

## Why

The hero phone still looks slightly blurred when the pointer moves over the hero, and the feature phones look blurred all the time. Measured in Chromium: the 3D tilt costs about 30 % of the screenshot's sharpness, even at 3°, and the scroll parallax of the feature phones costs up to 50 % (at a 2× screen), because any rotation or sub-pixel translation makes the browser resample the image. The current requirement ("tilts and stays crisp") cannot be met: the phone has to stop moving.

## What Changes

- The hero phone no longer tilts: its screenshot is as sharp as the image itself at every moment. On a desktop with a mouse, moving the pointer over the hero slides a soft light reflection across the phone's glass and shifts the two floating cards a few pixels, eased, so the hero still reacts to the pointer.
- Feature phones and wide screenshots no longer drift with the scroll; a soft tinted shape behind each of them drifts instead, so the depth effect stays and the screenshots stay sharp.
- Reveals on scroll are unchanged (they end at rest, without transform).

Out of scope: the screenshots themselves (replacing the cropped captures with raw ones is a separate follow-up), the cross-fade timing, the floating cards' content.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `visual-design`: the hero phone stays still and sharp, with a reflection and floating cards reacting to the pointer; scroll parallax moves the backdrop shapes, not the screenshots.

## Impact

- Code: hero section (pointer handling, reflection layer, floating cards), feature block (backdrop shape), parallax styles in the global stylesheet.
- Dependencies: `motion-v` and `@vueuse/core` (same animation stack as the user's other Nuxt projects) for the hero's pointer springs; `playwright-core` as a dev dependency for the sharpness check.
- No content or URL change.
