# Spec Delta

## Purpose

Let the maintainer edit and publish the site's articles and pages from any browser, with a preview, without touching the codebase or changing the public site.

## ADDED Requirements

### Requirement: Private editing site
The editing site SHALL be served at `https://admin.caissio.app/` and SHALL let in only GitHub accounts with write access to the site's repository; every other visitor SHALL see only the sign-in screen. Every admin response SHALL carry `X-Robots-Tag: noindex, nofollow`, and the admin site SHALL appear in no sitemap.

#### Scenario: Stranger tries to sign in
- **GIVEN** a GitHub account without write access to the repository
- **WHEN** it signs in on `admin.caissio.app`
- **THEN** it is refused and sees no content editor

#### Scenario: Maintainer signs in
- **WHEN** the maintainer signs in with GitHub
- **THEN** the site opens with the content editor

### Requirement: Editable content
The editor SHALL edit blog articles in the four languages (create, edit, delete, front matter fields, images uploaded to the repository) and the Markdown pages (privacy policy, legal notice text), and SHALL show each change in a live preview of the page before it is published.

#### Scenario: New Spanish translation
- **WHEN** the maintainer creates the Spanish version of an article with the same translation key
- **THEN** the preview shows it with its language switcher pointing to the other versions

### Requirement: Publication through Git
Publishing from the editor SHALL commit the changed files to `main` with a message naming them, and the site SHALL go live through the existing publication from `main`; a change that fails the content check SHALL not be published.

#### Scenario: Typo fixed
- **WHEN** the maintainer fixes a typo in an English article and publishes
- **THEN** a commit appears on `main` and `https://caissio.app/en/blog/<slug>/` shows the fix within 10 minutes

### Requirement: Public site untouched
The public site SHALL contain no editor code, make no request to the admin site and keep its JavaScript budget; it SHALL stay plain static files.

#### Scenario: Public home page
- **WHEN** `https://caissio.app/` loads
- **THEN** no request goes to `admin.caissio.app` and no editor script is downloaded
