# deployment Specification

## Purpose

Publish the built site to the production server from the main branch, so that what is live is always a complete, checked build that can be rolled back.

## Requirements

### Requirement: Publication from main
Every push to the main branch SHALL build the site and publish it to `https://caissio.app/` within 10 minutes, without any manual step.

#### Scenario: Copy change pushed
- **GIVEN** a commit on main that changes a sentence of the French home page
- **WHEN** it is pushed
- **THEN** `https://caissio.app/` shows the new sentence within 10 minutes

### Requirement: Broken builds not published
A push whose content check, lint, type check or build fails SHALL publish nothing, and the previous version SHALL stay live.

#### Scenario: Missing Spanish key
- **GIVEN** a commit that removes a key from the Spanish messages
- **WHEN** it is pushed to main
- **THEN** the publication fails and `https://caissio.app/` keeps serving the previous version

### Requirement: Host details required
Publication SHALL fail while the legal notice's host details (name, address, phone) are not all set, so that the site is never live without them.

#### Scenario: Host phone missing
- **GIVEN** a host name and address set but no phone
- **WHEN** a commit is pushed to main
- **THEN** the publication fails with a message naming the missing host detail

### Requirement: Atomic switch
A new version SHALL replace the live one in a single switch, so that no visitor ever gets a page from one version with assets from another or a missing file during publication.

#### Scenario: Visit during publication
- **WHEN** a visitor loads the home page while a new version is being uploaded
- **THEN** every file they receive belongs to the same version

### Requirement: Rollback
The server SHALL keep the 5 most recent published versions, and switching back to any of them SHALL take one command and less than one minute.

#### Scenario: Bad version live
- **GIVEN** a published version with a visible mistake
- **WHEN** the maintainer rolls back to the previous version
- **THEN** `https://caissio.app/` serves the previous version within one minute
