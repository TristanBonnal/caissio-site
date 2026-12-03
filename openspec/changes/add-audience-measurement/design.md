# Design

## Context

The Pi runs nginx for `caissio.app` (from `host-on-raspberry-pi`), with a CSP of `default-src 'self'` and `connect-src 'self'`. The home page ships 137.7 KB of gzipped JS against a 140 KB budget. Matomo 5 offers a CNIL compliance mode (Administration › Privacy › Compliance) that enforces the exemption settings; the CNIL publishes a Matomo configuration guide and a self-assessment grid. Play Store badges already carry a `placement` (header, hero, sticky, pricing, article, …) for campaign parameters.

## Goals / Non-Goals

**Goals:**
- Exemption conditions met and documented (self-assessment grid kept in the repo).
- No change to the site's static nature, CSP origins or JS budget.

**Non-Goals:**
- Real-time dashboards, e-mail reports, user IDs.

## Decisions

### D1. Matomo on the Pi, own subdomain for the UI
Matomo 5 with PHP 8.2-FPM and MariaDB from Debian, served by nginx at `stats.caissio.app` (certificate added to certbot), admin login with two-factor authentication, CNIL compliance mode enabled, browser-triggered archiving off and a systemd timer running `core:archive` hourly, raw data deletion at 13 months, nightly `mysqldump` kept 7 days. The self-assessment grid is filled and stored in `deploy/matomo/cnil-self-assessment.md`.
- Rejected: Matomo Cloud — a third party holding the data. Plausible or Umami — the user chose Matomo, and its CNIL mode is documented by the CNIL itself.

### D2. Tiny first-party tracker, not `matomo.js`
A client plugin (about 1 KB gzipped, loaded on `app:suspense:resolve` + idle) calls Matomo's HTTP Tracking API with `navigator.sendBeacon('/stats/matomo.php?…')`: `idsite`, `rec=1`, `url`, `action_name`, `urlref`, `res`, `lang`, `send_image=0`, and for presses `e_c=Play Store&e_a=press&e_n=<placement>`. It hooks page changes through the router and badge presses through the existing badge component. No `_id`, `cookie=0`: Matomo derives a daily visitor hash server-side, as in its cookieless mode.
- Rejected: `matomo.js` — about 23 KB gzipped, which breaks the 140 KB budget, and it needs `script-src` for its file. Server log import — the user wants Play Store presses, which logs do not see.

### D3. Same-origin endpoint through nginx
On `caissio.app`, `location = /stats/matomo.php` proxies to Matomo's `matomo.php` (passing `X-Forwarded-For` with the real address, which Matomo anonymises before storage; Matomo's `proxy_client_headers` set). Nothing else of Matomo is reachable from `caissio.app`. The CSP keeps `connect-src 'self'`.
- Rejected: posting to `stats.caissio.app` directly — a CSP change and a cross-origin request that privacy tools flag as a tracker domain.

### D4. Opt-out and browser signals
The plugin sends nothing when `navigator.doNotTrack === '1'`, `navigator.globalPrivacyControl === true`, the host is not `caissio.app`, or `localStorage['caissio:measurement'] === 'off'`. The privacy page shows a switch (a real `<button role="switch">`, text in four languages) that sets or clears that key; it renders as text only without JavaScript (nothing is measured without JavaScript either). Local storage is allowed here: it is set only by the visitor's own action and stores no identifier.
- Rejected: Matomo's opt-out iframe — loads Matomo's UI domain in the page and needs `frame-src`.

### D5. Trust strip wording
The "0" fact keeps its number and reads "compte, publicité ou traceur dans l'app" (and equivalents), so that it stays true next to the site's measurement.

## Risks / Trade-offs

- [Exemption rules tighten or the CNIL list no longer exists] → the self-assessment grid is kept current; the opt-out and browser signals go beyond the exemption's minimum.
- [Pi load from PHP and MariaDB] → hourly archiving, small traffic; nginx static serving is unaffected; memory checked after a week.
- [Beacon blocked by content blockers on `/stats/`] → accepted: undercounting is preferable to fingerprinting or path tricks.
- [Matomo security updates] → unattended-upgrades covers PHP and MariaDB; Matomo's own auto-update is off and updates are a monthly maintenance step in `deploy/README.md`.
