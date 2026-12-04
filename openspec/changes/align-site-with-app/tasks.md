# Tasks

## 1. Games count as reviews

- [x] 1.1 Add the `gamesSchedule` feature after `training` in `siteContent.ts` with its icon card in `FeatureIllustration.vue`, and its copy in the four locales (French from design D1, the others written natively); verify `npm test` (voice) passes and the section renders second, without a Pro tag, at 375 px and 1440 px in both themes
- [x] 1.2 Add the `gamesSchedule` comparison row (included in both columns) and the FAQ item in the four locales; verify the table and the FAQ (with JavaScript off too) and that the FAQ structured data in the built home page holds the new question

## 2. Claims brought in line with the app

- [x] 2.1 Rewrite the themes, games and learning copy in the four locales as in design D3, within 3 sentences or 4 bullets; verify each claim against the app's `settings`, `game-analysis` and `onboarding`/`training-sessions` specs and `npm test` passes
- [x] 2.2 Drop `weak` from `scripts/import-screens.mjs`, `ScreenName` and `public/screens/*/`; verify `npm run typecheck` and that no page requests `weak.png`

## 3. Integration

- [x] 3.1 Lint, typecheck and `nuxt generate` green; home page checked in a browser at 375 px and 1440 px in the four languages, with no console error and `check:budget` green
