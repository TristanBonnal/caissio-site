# Design

## Context

The Pi runs Debian 11 and Apache 2.4 (mpm_event, HTTP/2) for `caissio.app` (from `host-on-raspberry-pi`), with a CSP of `default-src 'self'` and `connect-src 'self'`, and logs through `caissio-anonlog` (addresses cut to /24, 7 days). It already has PHP 8.1 and 8.3 FPM from packages.sury.org, MariaDB 10.5, mod_proxy_fcgi, mod_setenvif and mod_evasive enabled, and about 3 GB of free memory out of 3.8 GB. The home page ships 170.1 KB of gzipped JS against the seo spec's 180 KB budget. Matomo 5's CNIL compliance mode (Administration › Privacy › Compliance) marks each criterion compliant, non-compliant or unknown and can enforce the settings; criteria marked unknown are checked by hand. The CNIL publishes a Matomo configuration guide and a self-assessment grid. Every Play Store link carries its placement in `utm_campaign` (`header`, `hero`, `sticky`, `plans`, `final`, `footer`, `404`, `blog-<slug>`); only some of them use the `PlayBadge` component.

## Goals / Non-Goals

**Goals:**
- Exemption conditions met and documented (self-assessment grid kept in the repo).
- No change to the site's static nature, CSP origins or JS budget.

**Non-Goals:**
- Real-time dashboards, e-mail reports, user IDs.

## Decisions

### D1. Matomo on the Pi, own subdomain for the UI
Matomo 5 in `/srv/matomo` (5.14.3 at installation, its GPG signature checked) on PHP 8.3-FPM (a pool of its own, user `matomo`) and the existing MariaDB (database and user `matomo`, the user logging in through MariaDB's Unix socket with no password; `deploy/matomo/database.sql` creates them, run by the setup when root logs in through its socket, otherwise once by the administrator), served by an Apache virtual host `stats.caissio.app` (CNAME `stats` to `caissio.app` at OVH, its own certbot certificate, logs through `caissio-anonlog`). Matomo protects `config/`, `tmp/` and `lang/` with `.htaccess` files, so its directory has `AllowOverride All`, unlike the site's. A separate, idempotent `deploy/matomo/setup.sh` installs it, so the site's `deploy/setup.sh` still needs neither PHP nor MariaDB. The admin login is a single super user with a long, unique password, without two-factor authentication (the owner's choice); the CNIL compliance mode is enforced in `config.ini.php`, so the interface cannot turn it off; browser-triggered archiving is off and a systemd timer runs `core:archive` hourly; raw data is deleted after 13 months; referrers are anonymised to their domain on the server too; a nightly `mysqldump`, run as the matomo user, is kept 7 days. The self-assessment grid is filled and stored in `deploy/matomo/cnil-self-assessment.md`.
- Rejected: Matomo Cloud — a third party holding the data. Plausible or Umami — the user chose Matomo, and its CNIL mode is documented by the CNIL itself.

### D2. Tiny first-party tracker, not `matomo.js`
A client plugin (about 1 KB gzipped, loaded on `app:suspense:resolve` + idle) calls Matomo's HTTP Tracking API with `navigator.sendBeacon('/stats/matomo.php?…')`: `idsite`, `rec=1`, `url` (without query or fragment, so no campaign parameter), `action_name`, `urlref` (the referrer's origin only, as the CNIL grid asks; none when it is not a web address), `lang`, `send_image=0`, and for presses `e_c=Play Store&e_a=press&e_n=<placement>` with the same `lang`, which Matomo's daily visitor hash includes, so a press stays in its visit. It hooks page changes through the router, and presses through one delegated click listener on links to `play.google.com`, which reads the placement from the link's `utm_campaign`: it covers the badge component and the header, sticky and plans links, and any later link without change. No `_id`, `cookie=0`: Matomo derives a daily visitor hash server-side, as in its cookieless mode.
- Rejected: `matomo.js` — about 23 KB gzipped, which breaks the 140 KB budget, and it needs `script-src` for its file. Server log import — the user wants Play Store presses, which logs do not see.

### D3. Same-origin endpoint in the site's virtual host
On the `caissio.app` virtual host, `Alias /stats/matomo.php /srv/matomo/matomo.php` with a `SetHandler` to Matomo's PHP-FPM socket for that one file: Matomo sees the visitor's real address, with no forwarding header to trust, and anonymises it before storage. Every other `/stats/` path falls through to the static 404, so nothing else of Matomo is reachable from `caissio.app`. The CSP keeps `connect-src 'self'`. Like every request, the hit is logged by `caissio-anonlog` with a /24 address and kept 7 days.
- Rejected: posting to `stats.caissio.app` directly — a CSP change and a cross-origin request that privacy tools flag as a tracker domain. Proxying to the stats virtual host over HTTP — a second request for nothing and a forwarded address Matomo would have to trust.

### D4. Opt-out and browser signals
The plugin sends nothing when `navigator.doNotTrack === '1'`, `navigator.globalPrivacyControl === true`, the host is not `caissio.app`, or `localStorage['caissio:measurement'] === 'off'`. The privacy page shows a switch (a real `<button role="switch">`, text in four languages) that sets or clears that key; it renders as text only without JavaScript (nothing is measured without JavaScript either). Local storage is allowed here: it is set only by the visitor's own action and stores no identifier.
- Rejected: Matomo's opt-out iframe — loads Matomo's UI domain in the page and needs `frame-src`.

### D5. Trust strip wording
The "0" fact keeps its number and reads "compte, publicité ou traceur dans l'app" (and equivalents), so that it stays true next to the site's measurement.

## Risks / Trade-offs

- [Exemption rules tighten or the CNIL list no longer exists] → the self-assessment grid is kept current; the opt-out and browser signals go beyond the exemption's minimum.
- [Pi load from PHP and MariaDB] → hourly archiving, small traffic; Apache's static serving is unaffected; memory checked after a week.
- [Matomo's `.htaccess` files ignored, exposing `config/config.ini.php`] → `AllowOverride All` on its directory, checked by a 403 on that file in the container test and on the Pi.
- [Debian 11 is out of LTS and PHP 8.3 comes from packages.sury.org] → Matomo needs nothing Debian 12 lacks; the planned Debian 12 upgrade reruns both setup scripts.
- [Matomo 6 needs MariaDB 10.6; Debian 11 has 10.5] → Matomo stays on 5.x, which still receives releases, until the Debian 12 upgrade brings MariaDB 10.11.
- [Beacon blocked by content blockers on `/stats/`] → accepted: undercounting is preferable to fingerprinting or path tricks.
- [Matomo security updates] → unattended-upgrades covers PHP and MariaDB; Matomo's own auto-update is off and updates are a monthly maintenance step in `deploy/README.md`.
