# Tasks

## 1. Measurement

- [x] 1.1 Write `scripts/check-sharpness.mjs` (D3) and an npm script `check:sharpness`; verify it fails on the current build (tilt and parallax) and prints the values per density

## 2. Hero

- [x] 2.1 Replace the phone transform by `--pointer-x`/`--pointer-y` on the hero, keeping the mouse-only and reduced-motion guards; verify the phone's computed `transform` stays `none` while the pointer moves
- [x] 2.2 Add the glass reflection layer inside the phone screen, tuned for light and dark themes; verify in a browser at 1440 px in both themes that it follows the pointer and does not cover the screenshot's text with a visible patch
- [x] 2.3 Shift the floating cards by at most 12 px from the pointer properties on top of their drift; verify they return to rest when the pointer leaves and do not move on touch or under reduced motion

## 3. Feature sections

- [x] 3.1 Move `.parallax` to a decorative backdrop shape behind each feature phone and wide card; verify the screenshot wrapper has no transform after its reveal and the shape drifts at most 40 px over the section's scroll

## 4. Checks

- [x] 4.1 `npm run check:sharpness` passes at 1×, 1.25× and 2× (every phone ≥ 95 % of its untransformed sharpness)
- [x] 4.3 Bring Lighthouse mobile performance back to ≥ 95 (91 before this change, also on `main`): styles inlined in the HTML, below-the-fold home sections hydrated when they come near the viewport, the hero's secondary screens loaded after the page has loaded; verify reveals still play and the cross-fade still runs
- [x] 4.2 Lint, typecheck and `nuxt generate` green; Lighthouse mobile ≥ 95 on every category for the home page in each language (measured behind a 40 ms latency proxy with simulated throttling, and with devtools throttling: a bare localhost trace runs the scripts before the first paint and under-reports performance at 90–91, `main` included); the home page checked in a browser at 375 px and 1440 px, light and dark, with and without reduced motion
