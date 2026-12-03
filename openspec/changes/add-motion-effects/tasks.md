# Tasks

## 1. Shared mechanisms

- [ ] 1.1 Extract `usePointerSprings` from the hero (D1), with the `data-pointer-active` attribute, and switch the hero to it; verify `npm run check:sharpness` still passes and the hero's reflection and cards behave as before
- [ ] 1.2 Write `useEnterFromBelow` (D2); verify it fires once for an element mounted below the fold and never for one already visible, or under reduced motion

## 2. Counting figures

- [ ] 2.1 Trust strip: count the whole-number figures (D3), with the final value in a visually hidden span and the counting digits in a fixed-width `aria-hidden` span; verify at 375 px that "12" and "4" count up and "0" counts down within 1.2 s, that the card widths don't change, and that at 1440 px a strip visible on load does not count
- [ ] 2.2 Hero memory card: count from 60 % and draw the curve on the first pointer entry (mouse) or on entering from below (touch/phone); verify it plays once, and not at all under reduced motion

## 3. Board and check marks

- [ ] 3.1 Starter board: SVG pieces with the server-rendered position after 3.♗b5, and the looping `useAnimate` sequence that pauses out of view (D5); verify the loop, the pause and resume, and the still final position without JavaScript and under reduced motion
- [ ] 3.2 Drawn check marks in the feature lists and the Free/Pro table (D4); verify they draw in sequence on reveal, and are complete without JavaScript, in a block visible on load, and under reduced motion

## 4. Pointer-reactive surfaces

- [ ] 4.1 Spotlight on the final call-to-action card from the pointer properties; verify it follows the mouse, settles when the pointer leaves, does not appear on touch, and the badge stays clickable
- [ ] 4.2 Privacy cards: move `.parallax` to an outer wrapper and tilt the card by at most 8° (D6); verify the computed transform of each card is `none` at rest and after the pointer leaves, and the scroll parallax still runs

## 5. Checks

- [ ] 5.1 Cumulative layout shift below 0.05 on the home page while figures count and check marks draw; no console error; `npm run check:sharpness` passes
- [ ] 5.2 Lint, typecheck and `nuxt generate` green; Lighthouse mobile ≥ 95 on every category for the home page in each language (behind the 40 ms latency proxy with simulated throttling, and with devtools throttling); the home page checked in a browser at 375 px and 1440 px, light and dark, with and without reduced motion
