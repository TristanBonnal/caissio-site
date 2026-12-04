# Design

## Context

In the app repo (`/var/www/html/caissio`, private on GitHub), `lib/features/settings/changelog.dart` lists releases newest first as Dart records (`version`, `date: DateTime(y, m, d)`, `notes: (l10n) => l10n.changelog1_0_11`), and the notes are ARB strings `changelog<version with underscores>` in `lib/core/l10n/app_{fr,en,es,pt}.arb`, one point per line. A guard test in the app keeps the first entry equal to `pubspec.yaml`'s version. The site already has `scripts/import-screens.mjs`, a dev-time import from the app repo whose output is committed.

## Goals / Non-Goals

**Goals:**
- No copy written twice: the site shows exactly the app's notes.
- The build stays independent of the app repo (CI cannot read a private sibling repo).

**Non-Goals:**
- Parsing Dart in general: only the shape of `changelog.dart` above.

## Decisions

### D1. Import script, committed JSON
`scripts/import-changelog.mjs` (npm `import:changelog`) reads the app repo path from `CAISSIO_APP_DIR` (default `../caissio`), extracts each record with a regular expression on `version:` and `DateTime(...)` (a missing day means the 1st, as the app's comment says), reads the four ARB files, maps app locale `pt` to site `pt-br`, splits notes on line breaks, and writes `app/data/changelog.json` (`[{ version, date: 'YYYY-MM-DD', notes: { fr: [...], en: [...], es: [...], 'pt-br': [...] } }]`). It fails if a record's ARB key is missing in any language.
- Rejected: reading the app repo at build time — CI has no access to the private repo, and the build would depend on a sibling checkout. A Git submodule — couples the repos for four strings per version. Fetching from the GitHub API with a token — a secret for public text.

### D2. Plain JSON imported by the page, not a content collection
The page imports the JSON statically, so it lands only in that page's chunk and its prerendered HTML; dates are formatted with `Intl.DateTimeFormat` in the page's locale (already the site's rule for localized formats).
- Rejected: a `@nuxt/content` data collection — adds a query layer and SQLite dump for one small list.

### D3. URL and labels
`/whats-new/` in every language, like `/privacy/` and `/legal/` (the site keeps page paths in English and localizes labels). Labels: Nouveautés, What's new, Novedades, Novidades. The latest version gets a pill "Dernière version" (localized). No structured data beyond the site's WebPage.
- Rejected: localized paths (`/nouveautes/`) — the site's other pages do not do it, and the language switcher would need a mapping for one page. `/changelog/` — a developer's word.

### D4. Content check
`scripts/check-content.mjs` validates `app/data/changelog.json`: versions unique and sorted by date descending, each with at least one non-empty point in each language.

## Risks / Trade-offs

- [The maintainer forgets to import after a release] → the import is added to the app's release checklist in `docs/LAUNCH.md` (app repo) as a follow-up, and the page shows the date of each version, so staleness is visible.
- [The Dart file's shape changes] → the script fails loudly on an unparsable record rather than skipping it.
