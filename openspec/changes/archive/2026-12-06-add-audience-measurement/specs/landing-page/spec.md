# Spec Delta

## MODIFIED Requirements

### Requirement: Trust strip
The trust strip SHALL state facts only, each checked against the app repo: FSRS-6 scheduling, 12 ready-made repertoires, offline Stockfish, 4 languages, and no account and no tracker in the app, worded so that the "no tracker" fact clearly concerns the app. It SHALL NOT show ratings, download counts or reviews until real ones exist.

#### Scenario: No invented social proof
- **WHEN** the trust strip renders
- **THEN** it shows no star rating, review quote or install count

#### Scenario: App, not site
- **WHEN** the French trust strip renders
- **THEN** its "0" fact reads as the app having no account, ads or tracker
