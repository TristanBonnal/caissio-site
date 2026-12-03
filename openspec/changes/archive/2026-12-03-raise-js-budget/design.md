# Design

## Context

Measured on 2026-12-03 with Lighthouse 12 (mobile, simulated throttling) on the built output served locally:

| Build | Home JS gzipped | Performance | FCP | LCP | TBT |
|---|---|---|---|---|---|
| f02a69a, before motion effects | 149 KB | 91 | 2.4 s | 3.0 s | 0 ms |
| main (8cb416c), with motion effects, prose components trimmed | 165.5 KB | 92 | 2.4 s | 2.9 s | 0 ms |
| same, all scripts blocked | 0 KB | 99 | 1.4 s | 2.1 s | 0 ms |
| this change (main with motion effects 171 KB, trimmed) | 170 KB | 91 | — | 3.0 s | 0 ms |

The entry chunk alone is about 118 KB gzipped (Vue runtime, Nuxt, vue-router, vue-i18n, unhead); motion-v accounts for 16 to 20 KB, split between the home page chunk, the features chunk and a prefetched animation engine.

## Goals / Non-Goals

**Goals:** a budget that holds today's page with room for small additions, and a check that catches a regression.

**Non-Goals:** reaching the Lighthouse Performance 95 and LCP 2.0 s targets (separate investigation); removing motion-v.

## Decisions

### D1. Budget at 180 KB gzipped
About 10 KB above the trimmed page (170 KB), so a new dependency of a few kilobytes passes, but a second animation or UI library does not.
- Rejected: keep 140 KB and remove motion-v — the before/after runs show no measurable change in Performance, LCP or TBT for its 16 to 20 KB, against rewriting four animated components. Measure only the initial module graph (without prefetches) — prefetched chunks are downloaded on every visit too, so they count.

### D2. Trim with build options only
`i18n.bundle.fullInstall: false` (no `<i18n-t>` or `v-t` in the app) and `mdc.components.prose: false` (prose components render the same tags without them). Together they save about 1 KB.
- Rejected: `i18n.bundle.dropMessageCompiler` — saves 4.5 KB more, but messages fetched at runtime with placeholders then render raw after hydration (`Publié le {date} · {minutes} min de lecture` on articles, with a hydration mismatch). Replacing `ContentRenderer` with prerendered HTML — more code for the same pages.

### D3. Check after the build, gzip level 6
`scripts/check-budget.mjs` reads the four home pages of `.output/public`, collects the entry script, module preloads and script prefetches, and gzips each at the default level, close to what Apache's mod_deflate sends.
- Rejected: Lighthouse's total byte weight — needs a browser and a server in the build.

## Risks / Trade-offs

- [The budget grows silently over time] → the check fails as soon as a home page goes over 180 KB, and raising it again needs a spec change.
- [Prose components off] → internal links in Markdown are plain `<a>`, so they reload the page instead of navigating in the app; acceptable for a static site whose articles rarely link inside it.
