# Tasks

## 1. Budget check

- [x] 1.1 Write `scripts/check-budget.mjs` and npm script `check:budget` (gzipped entry, module preloads and script prefetches of each home page, 180 KB limit); verify it fails on the current build with a 140 KB limit

## 2. Trim the entry chunk

- [x] 2.1 Set `i18n.bundle.fullInstall` to `false` and `mdc.components.prose` to `false`; verify the article and privacy pages render the same HTML in French and English, hydrate without mismatch, and the language banner still switches messages

## 3. Final checks

- [x] 3.1 Lint, typecheck and nuxt generate green; `check:budget` passes for the four home pages; Lighthouse mobile on the home page in each language recorded (Performance, LCP, TBT) to compare with 91 / 3.0 s / 0 ms before motion effects; every changed page (home, blog article, privacy) checked in a browser at 375 px and 1440 px
