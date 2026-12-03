# Tasks

## 1. Shared mechanisms

- [x] 1.1 Extract `usePointerSprings` from the hero (D1), with the `data-pointer-active` attribute, and switch the hero to it; verify `npm run check:sharpness` still passes and the hero's reflection and cards behave as before
- [x] 1.2 Write `useEnterFromBelow` (D2); verify it fires once for an element mounted below the fold and never for one already visible, or under reduced motion

## 2. Counting figures

- [x] 2.1 Trust strip: count the whole-number figures (D3), with the final value in a visually hidden span and the counting digits in a fixed-width `aria-hidden` span; verify at 375 px that "12" and "4" count up and "0" counts down within 1.2 s, that the card widths don't change, and that at 1440 px a strip visible on load does not count
- [x] 2.2 Hero memory card: count from 60 % and draw the curve on the first pointer entry (mouse) or on entering from below (touch/phone); verify it plays once, and not at all under reduced motion

## 3. Board and check marks

- [x] 3.1 Starter board: SVG pieces with the server-rendered position after 3.♗b5, and the looping `useAnimate` sequence that pauses out of view (D5); verify the loop, the pause and resume, and the still final position without JavaScript and under reduced motion
- [x] 3.2 Drawn check marks in the feature lists and the Free/Pro table (D4); verify they draw in sequence on reveal, and are complete without JavaScript, in a block visible on load, and under reduced motion

## 4. Pointer-reactive surfaces

- [x] 4.1 Spotlight on the final call-to-action card from the pointer properties; verify it follows the mouse, settles when the pointer leaves, does not appear on touch, and the badge stays clickable
- [x] 4.2 Privacy cards: move `.parallax` to an outer wrapper and tilt the card by at most 8° (D6); verify the computed transform of each card is `none` at rest and after the pointer leaves, and the scroll parallax still runs

## 5. Checks

- [x] 5.1 Cumulative layout shift below 0.05 on the home page while figures count and check marks draw; no console error; `npm run check:sharpness` passes
- [x] 5.2 Lint, typecheck and `nuxt generate` green; Lighthouse mobile performance ≥ 94 and 100 on the other categories for the home page in each language (behind the 40 ms latency proxy with simulated throttling, and with devtools throttling); the home page checked in a browser at 375 px and 1440 px, light and dark, with and without reduced motion

## Status (2026-12-03)

- Every task is done; the change is ready to archive (`openspec-archive-change add-motion-effects`).
- Last measurements: performance 94 (FCP 2.2 s, LCP 2.6–2.8 s) behind the proxy, 100 with devtools throttling, 100 on the other categories, in all 4 languages. CLS ≤ 0.0001, no console error, `npm run check:sharpness` passes.
- Branch `feature/add-motion-effects` is based on `feature/sharpen-phone-mockups`, which is not merged into `main` yet: merge both, or merge this branch alone, since it carries the sharpen commits.
- Measuring again: `npm run generate`, serve `.output/public` on port 4173, put a proxy that delays each response by 40 ms on port 4174, then `npx lighthouse@12 http://localhost:4174/ --chrome-flags="--headless=new"`.
