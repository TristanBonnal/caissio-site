# Spec Delta

## MODIFIED Requirements

### Requirement: Performance budgets
On a Lighthouse mobile run of the home page in each language, served from the built output, the site SHALL score at least 95 in Performance, Accessibility, Best Practices and SEO, with LCP under 2.0 s, CLS under 0.05 and TBT under 150 ms; the JavaScript the home page downloads without interaction (entry module, module preloads and script prefetches) SHALL weigh at most 180 KB gzipped.

#### Scenario: Lighthouse on /pt-br/
- **WHEN** Lighthouse runs on `/pt-br/` in mobile mode
- **THEN** every category scores 95 or more

#### Scenario: JavaScript weight of a home page
- **GIVEN** the built output
- **WHEN** the JavaScript of `/`, `/en/`, `/es/` and `/pt-br/` is measured gzipped
- **THEN** each home page stays at or under 180 KB
