# Design

## Context

Measured on the built site (Chromium, 1440 × 900, sharpness as the variance of a Laplacian filter over the phone screen):

| Screen density | Hero at rest | Hero tilted 6° | Hero tilted 3° | Feature phone with parallax | Same without transform |
|---|---|---|---|---|---|
| 1× | 1030 | 727 | 796 | 470 | 697 |
| 1.25× | 833 | 466 | 456 | 556 | 605 |
| 2× | 599 | 389 | 408 | 274 | 543 |

Any rotation, and any translation that does not land on whole device pixels, makes the compositor resample the layer bilinearly. `will-change` makes no difference. Translations by whole CSS pixels are sharp at 1× and 2× but not at 1.25× or 1.5×, the common Windows scalings. The image files are not the cause: at rest the hero is as sharp as a Lanczos downscale of the source PNG, and the browser picks a candidate of at least the displayed width × density.

The parallax is a CSS scroll-driven animation (`animation-timeline: view()`) on `.parallax`, which wraps the feature phones and wide cards. The hero tilt is a `requestAnimationFrame` easing on `.hero-phone`.

## Goals / Non-Goals

**Goals:**
- Screenshots as sharp as the image at every density and at every moment, verified by measurement.
- The hero still reacts to the pointer; the feature sections keep a sense of depth on scroll.

**Non-Goals:**
- New screenshots or new hero content.

## Decisions

### D1. The phone never moves; a reflection and the cards react to the pointer
The hand-written `requestAnimationFrame` easing is replaced by the animation libraries used in the user's other Nuxt projects (images-toolbox): `motion-v` (Nuxt module `motion-v/nuxt`) springs (`useSpring`, `useMotionValueEvent`, `useReducedMotion`), still mouse only and not under reduced motion. The springs write CSS custom properties on the hero (`--pointer-x`, `--pointer-y`, from −1 to 1, and `--pointer-presence`, from 0 to 1) instead of a transform on the phone. A reflection layer over the screen (`pointer-events: none`, a radial white gradient at low opacity with `mix-blend-mode: soft-light`, inside the screen's rounded clip) is positioned from those properties through `background-position`, which repaints only this layer and never resamples the screenshot. The floating cards add `translate: calc(var(--pointer-x) * 12px) calc(var(--pointer-y) * 12px)` to their drift: they contain text, but they are small, already move (drift animation) and are not where the eye reads.
- Rejected: a smaller tilt — still 20 to 30 % softer (3° row above). Re-rasterizing at higher scale (layout at 2× and `scale(0.5)`) — fragile across browsers and doubles the layer memory. Removing every hover effect — the user chose the reflection.

### D2. Parallax moves a backdrop shape, not the screenshot
`.parallax` moves from the screenshot wrapper to a new decorative element behind it: a rounded blob tinted with `--c-surface`/`--c-glow` (`aria-hidden`, absolutely positioned, `z-index: -1`), so it can drift on any sub-pixel position without visible cost. The screenshot wrapper keeps only the reveal.
- Rejected: `steps()` timing to land on whole pixels — still blurred at 1.25× and 1.5×, and visible as judder. Rounding the offset in JavaScript on scroll — a scroll handler for a decoration, and the same fractional-density problem. Dropping parallax entirely — loses the depth the visual-design spec asks for.

### D3. Measurement kept as a check
A Playwright script (`scripts/check-sharpness.mjs`, dev only, on `playwright-core` as a dev dependency) loads the built site at 1×, 1.25× and 2×, measures each phone screen with the pointer at rest, with the pointer over the hero and after a scroll, and fails if any is below 95 % of the same element with transforms removed. It is run by hand before archive, not in CI (it needs a browser).
- Rejected: eyeballing screenshots — the difference at 1× is easy to miss, and the user saw it anyway.

### D4. Home page performance kept at Lighthouse ≥ 95
Measured before this change: performance 91 on every home page (FCP 2.4 s, LCP 3.1 s, simulated mobile), because about 370 KB start downloading before the first paint and share the simulated bandwidth with the LCP screenshot. The fix trims what loads before the first paint rather than the effects: all styles are inlined (`features.inlineStyles`), the sections below the hero hydrate when they come within 600 px of the viewport (`hydrate-on-visible`, so the reveal directive still mounts while they are below the fold), and the hero's secondary screens are rendered after the page's `load` event, since they only appear 4.5 s into the cross-fade.

## Risks / Trade-offs

- [`motion-v` adds JavaScript to the home page] → only its spring and motion-value utilities are imported, tree-shaken; the bundle delta and Lighthouse are checked before archive. Scroll reveals and parallax stay in CSS (no JavaScript, content visible without it).
- [The reflection looks like a smudge in dark mode] → its opacity is set per theme (lower in dark), checked in both themes.
- [Floating cards' text softens while moving] → accepted: 12 px max, small text already in motion; they settle on whole pixels at rest because the eased value returns to 0.
