# Spec Delta

## REMOVED Requirements

### Requirement: Performance budgets
**Reason**: the Lighthouse scores and the LCP, CLS and TBT thresholds are dropped; the JavaScript budget, the only part kept, moves to its own requirement.
**Migration**: see "JavaScript budget" below; no Lighthouse run is required any more.

## ADDED Requirements

### Requirement: JavaScript budget
The JavaScript the home page downloads without interaction (entry module, module preloads and script prefetches) SHALL weigh at most 180 KB gzipped in each language, measured on the built output.

#### Scenario: JavaScript weight of a home page
- **GIVEN** the built output
- **WHEN** the JavaScript of `/`, `/en/`, `/es/` and `/pt-br/` is measured gzipped
- **THEN** each home page stays at or under 180 KB
