# Proposal

## Why

The SEO spec asks for a Lighthouse mobile score of at least 95 in every category, with LCP under 2.0 s, CLS under 0.05 and TBT under 150 ms, and every change's tasks end with that run. The home page has never met the Performance part (89 to 96 depending on the server and the run, LCP 2.4 to 3.3 s), the score moves by several points from one local run to the next, and changes that do not touch the home page keep inheriting a check they cannot pass. The owner drops the target.

## What Changes

- Visitors see no difference: no page changes.
- The performance requirement is replaced by one that keeps only the JavaScript budget of the home page (180 KB gzipped, measured by `check:budget`); the Lighthouse scores and the LCP, CLS and TBT thresholds go.
- The project's task rule and the final task of the open changes no longer ask for a Lighthouse run.

Out of scope: the motion effects' own layout-shift check, the JavaScript budget itself, and past results recorded in done tasks and archived changes, which stay as they were.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `seo`: the performance requirement gives way to a JavaScript budget requirement, the home page JavaScript budget alone.

## Impact

- `openspec/specs/seo/spec.md` (via this change), `openspec/config.yaml` (task rule), the final task of `add-content-studio`, `add-feedback-form`, `add-guide-articles` and `refine-editorial-voice`.
