# Proposal

## Why

The home page now moves only through reveals, a parallax and the hero reflection. The user wants it to feel more alive with the same animation stack as their other Nuxt projects (`motion-v` and `@vueuse/core`). The effects they picked are counting figures, a board that plays moves, check marks that draw themselves, and surfaces that react to the pointer. None of them may cost the site its sharpness, its accessibility or its Lighthouse score.

## What Changes

- **Counting figures:** when a visitor scrolls the trust strip into view, its numbers count up to their value (12 openings, 4 languages) and the "0" counts down to zero. On desktop, the hero's "Memory 90 %" card counts up and draws its curve the first time the pointer enters the hero. On mobile it does this when the card scrolls into view. Words such as "FSRS-6" or "Stockfish" stay as they are.
- **Board that plays:** in the "starters" illustration, the mini board plays a short opening (1.e4 e5 2.♘f3 ♘c6 3.♗b5) in a loop while it is on screen. Pieces glide with a spring, and the board pauses when it leaves the viewport.
- **Check marks that draw:** the check marks of the feature lists and of the Free/Pro table draw one after the other when their block reveals.
- **Pointer-reactive surfaces (desktop with a mouse):** a soft spotlight follows the pointer across the final call-to-action card, and the four privacy cards ("offline", "no tracker"…) tilt slightly toward the pointer with a spring. Both return to rest when the pointer leaves.
- **Rules for every effect:** content is complete and visible without JavaScript. Elements already on screen when the page becomes interactive show their final state without animating. Nothing moves under reduced motion. Phone screenshots are never transformed. Screen readers get the final values.

Out of scope: animating the hero title or anything above the fold at first paint, a blog reading-progress bar (not chosen), new screenshots, changes to copy or to the figures themselves.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `visual-design`: new requirements for counting trust figures, the memory card coming alive, the playing starter board, drawn check marks and pointer-reactive surfaces. The "Motion never blocks" requirement now also allows paint-only effects on small decorative elements that never shift layout.

## Impact

- Code: trust strip, hero floating memory card, starter and privacy illustrations, feature bullets, pricing table, final call-to-action card. A shared pointer composable is extracted from the hero so the hero, the call-to-action card and the privacy cards use the same springs.
- Dependencies: none new (`motion-v` and `@vueuse/core` are already installed).
- Performance: the new code lives in sections that hydrate near the viewport, except the trust strip. Lighthouse mobile performance stays ≥ 94 behind the 40 ms latency proxy with simulated throttling (the method recorded in the archived `sharpen-phone-mockups` change), and 100 with devtools throttling; accessibility, best practices and SEO stay at 100. The user accepted 94 instead of 95 on 2026-12-03.
