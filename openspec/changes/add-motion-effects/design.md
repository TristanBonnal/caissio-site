# Design

## Context

- The hero's pointer effects (reflection and floating cards) already run on `motion-v` springs that write `--pointer-x`, `--pointer-y` and `--pointer-presence` on the hero. They listen for events with `useEventListener` and respect `useReducedMotion`.
- Reveals come from the `v-reveal` directive. It hides an element only if it is below the fold when it mounts (`reveal-pending`), then adds `reveal-shown` when the element scrolls in. Sections below the hero hydrate within 600 px of the viewport (`hydrate-on-visible`), so their directives mount while they are still below the fold.
- Measured constraint (archived `sharpen-phone-mockups`): any transform on a raster screenshot blurs it. Text and SVG tolerate a transform while moving, as long as they rest with no transform.
- With Lighthouse's simulated throttling, everything requested before the first paint counts. Only the trust strip and the hero are in the initial bundle.

## Goals / Non-Goals

**Goals:**
- One shared pointer mechanism and one shared "entered the viewport from below" rule, used by every effect.
- Server-rendered HTML that already shows each final state, so nothing depends on JavaScript to become visible.

**Non-Goals:**
- Animation on routes other than the home page.
- A general animation framework or presets. Each effect stays local to its component.

## Decisions

### D1. Shared pointer composable extracted from the hero
`usePointerSprings(target, options)` holds the hero's springs, mouse-only and reduced-motion guards, clamping and reset on leave. It writes the three CSS properties on `target` and sets a `data-pointer-active` attribute while any value is not at rest. The hero, the call-to-action card and each privacy card call it. CSS reads the properties: the spotlight uses a radial gradient's `background-position`, and the tilt uses `transform: perspective(700px) rotateX(...) rotateY(...)`, applied only under `[data-pointer-active]` so that at rest the computed transform is `none`.
- Rejected: binding `motion-v` motion values to the element's `style` per component. That copies the guards three times and puts a transform on the card even at rest. Rejected too: VueUse `useMouseInElement`, which listens on the window for every mouse move on the page and reacts to touch-emulated mouse events.

### D2. "Entered from below" rule, shared with the reveals
`useEnterFromBelow(target, onEnter)` uses VueUse `useIntersectionObserver`. When `target` mounts, it checks whether the element is below the fold, which is exactly what `v-reveal` checks. If it is not, or under reduced motion, it never calls `onEnter`, so the server-rendered final state stays. Otherwise it calls `onEnter` once, the first time the element intersects, using the same root margin as the reveals.
- Rejected: `motion-v`'s `<Motion :initial :while-in-view>`. Its initial state is rendered on the server, so content would be hidden without JavaScript, against the spec. Rejected too: `useInView` from `motion-v` alone. It does not know the element was already visible at mount, so a visible figure would reset and replay.

### D3. Counting with a `motion-v` follow value
A shared `useProgressTween` composable wraps `useFollowValue(1, { type: 'tween', duration: 1000, ease: 'easeOut' })`. At this level the duration is in milliseconds. `play()` jumps the value to 0 and sets it to 1, and each change reports the progress. Each count turns that progress into an integer between its start and its value. The text is split into the integer and its suffix ("90" and " %"). The counting digits sit in an `aria-hidden` span, sized with `font-variant-numeric: tabular-nums` and a width of `ch` units equal to the final value's digit count. The final value sits in a visually hidden span for assistive technologies. The memory card's curve uses `pathLength="1"` and sets `stroke-dashoffset` to `1 − progress` from its own tween.
- Rejected: `motion-v`'s `animate()`. It adds about 16 KB gzip to the home page's initial JavaScript (sequences, element animation), which measured Lighthouse at 93 instead of 95. The follow value reuses the engine the springs already load. Rejected too: a CSS `@property` integer counter. It needs `content:` in a pseudo-element, which screen readers handle inconsistently, and it cannot start on "pointer entered the hero". Rejected also: `setInterval`, which is frame-rate dependent and has no easing.

### D4. Check marks drawn in CSS, triggered by the reveal
Check paths get `pathLength="1"` and a `--check-index` style. Under `.reveal-shown`, CSS animates `stroke-dashoffset` from 1 to 0, 350 ms long and `calc(var(--check-index) * 70ms + var(--reveal-delay, 0ms))` late. Outside `.reveal-shown`, which covers no JavaScript, an already visible block and reduced motion, the path is complete.
- Rejected: one `motion-v` animation per check mark. It needs a mounted hook per item and duplicates the reveal state that `reveal-shown` already exposes. This is the one effect where plain CSS is the existing, simpler solution.

### D5. Starter board driven by an `animate` sequence
The board becomes SVG pieces: pawns e2 and e7, knights g1 and b8, bishop f1, each a `<g>` whose position is a square. The server renders the position after 3.♗b5. On the client, whenever at least half of the board is visible (`threshold: 0.5`, under reduced motion never), `useAnimate` from `motion-v` runs a sequence. The pieces snap to the start position with a fade, then each move animates `x`/`y` in SVG user units with `type: 'spring'`, 1 s apart. The sequence loops while the board is visible and is paused (`animation.pause()`) when the board leaves the viewport. Unlike D2, it also starts for a board already visible on load: each loop opens with a fade and a reset, so the first frames never jump. Pieces are simple flat silhouettes in the palette's ink and canvas tones, drawn in the component.
- Rejected: Unicode chess glyphs as SVG text. Lexend and Nunito have no chess glyphs, so the fallback font differs per platform. Rejected too: CSS keyframes, which cannot pause on leaving the viewport without JavaScript anyway, and get long and brittle for a five-move sequence with resets.

### D6. Privacy cards: tilt moves from the parallax element to the card
These cards carry `.parallax` today, and a CSS animation on `transform` would override the tilt. Each card gets an outer wrapper that keeps `.parallax`, and the card inside tilts. Tilt is at most 8°, and the card's text is only transformed while the pointer is on it.
- Rejected: dropping the parallax on these cards, which loses the depth effect the spec asks for. Rejected too: composing both effects into one `transform` in JavaScript, which turns a CSS scroll animation into a scroll handler.

## Risks / Trade-offs

- [The trust strip's code lands in the initial bundle] → it only imports `useProgressTween` and `useEnterFromBelow`. Measured: page chunk +1.6 KB gzip, HTML +0.9 KB gzip; simulated Lighthouse behind the proxy went from 95 (FCP 2.0 s) to 94 (FCP 2.2 s), accepted by the user. Lantern runs the hydration before the first paint on localhost, so the i18n `messages.json` request falls into the FCP graph. Tried without gain: i18n `experimental.preload` (HTML 28 → 47.6 KB gzip, still 94).
- [A count starting late looks like a glitch if the visitor scrolls fast] → the count starts on the first intersection and lasts at most 1.2 s. Values never jump backward once shown, because a figure that was visible at mount never counts.
- [Tilted text softens while the pointer moves] → accepted: 8° maximum, decorative cards, and no transform at rest.
- [The board's loop costs CPU when idle] → it runs only while at least half visible, and a paused animation uses no frames.
