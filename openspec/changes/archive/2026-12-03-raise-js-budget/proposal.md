# Proposal

## Why

The home page sends 171 KB of JavaScript gzipped (entry module, module preloads and script prefetches), over the 140 KB the SEO spec allows. The budget was already exceeded before the motion effects (149 KB at f02a69a): most of the weight is the framework itself (Vue, Nuxt, vue-i18n, unhead, about 118 KB for the entry chunk). Measured with Lighthouse 12 mobile on the built output, the motion effects cost nothing visible: Performance 91 and LCP 3.0 s without them, 91 to 92 and 2.9 to 3.0 s with them, TBT 0 ms in both. Removing motion-v to fit 140 KB would rewrite the animations for no measurable gain.

## What Changes

- Visitors see no difference: the page and its animations stay as they are.
- The JavaScript budget of the home page goes from 140 KB to 180 KB gzipped, about 10 KB above today's weight (170 KB).
- Two build options trim what the browser never needs: vue-i18n's global components (no `<i18n-t>` or `v-t` in the app), and the Markdown prose components registered globally in every page's entry chunk (articles and legal pages keep the same HTML).
- A `check:budget` script measures the JavaScript of each home page after a build and fails over the budget.

Out of scope: the Lighthouse Performance score and LCP targets of the same requirement, which the home page does not meet today (91 and 3.0 s in a local mobile run, in each language) whatever the JavaScript budget; they need their own investigation of what delays the hero image.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `seo`: the home page JavaScript budget is 180 KB gzipped.

## Impact

- `openspec/specs/seo/spec.md` (via this change), `nuxt.config.ts` (i18n bundle and mdc options), new `scripts/check-budget.mjs` and npm script `check:budget`.
