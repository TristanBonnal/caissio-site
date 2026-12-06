# Tasks

## 1. Statistics server

- [x] 1.1 Add `deploy/matomo/` (Apache virtual host `stats.caissio.app`, PHP 8.3-FPM pool, MariaDB database and user, archiving timer, backup timer) and its idempotent `deploy/matomo/setup.sh`; container test (Debian 11, Apache, PHP-FPM, a stub `matomo.php`): `apache2ctl configtest` passes, a second run changes nothing, `/config/config.ini.php` is refused and the site's other virtual hosts still answer
- [x] 1.2 On the Pi: CNAME `stats` at OVH and certificate for `stats.caissio.app`, Matomo 5 install (release signature checked), single admin (two-factor login dropped by the owner), site `https://caissio.app` created, CNIL compliance mode enforced, raw data deletion at 13 months, browser archiving off; verify the compliance page shows every criterion compliant and that each one Matomo marks unknown is answered in the self-assessment (2026-12-04: setup run in both phases, certificate until 2027-03-04 with its renewal dry run passing; Matomo 5.14.3, the latest 5.x, identical to the release whose signature checks with key F529 A270 … E5D2 C749; installer kept to the local network until the super user existed; site 1 `Caïssio`, Europe/Paris, no goal, no e-commerce; CNIL mode enforced in `config.ini.php`, every criterion compliant, only the opt-out unknown and answered in the self-assessment; IP 2 bytes also for geolocation, referrer kept to its domain, raw data deleted after 395 days, browser archiving off, hourly archiving runs)
- [x] 1.3 Fill `deploy/matomo/cnil-self-assessment.md` from the CNIL grid; verify every line has an answer and a setting or reason

## 2. Same-origin endpoint

- [x] 2.1 Add `/stats/matomo.php` to `deploy/apache/caissio.app.conf` (D3); container test: the stub receives the client's address and `/stats/index.php` is a 404; on the Pi, verify with `curl` that a test hit is recorded (2026-12-04: container test passes on the merged branch, 111 checks; on the Pi, a `curl` hit to `https://caissio.app/stats/matomo.php` answered 204 and was recorded with the address cut to `192.168.0.0`, the referrer cut to its domain, no screen size and the browser's major version only; `/stats/index.php` and `/stats/config/config.ini.php` are 404, `stats.caissio.app/config/` and `/tmp/` 403; the test visits were deleted)

## 3. Site code

- [x] 3.1 Write the tracker plugin (D2, D4): page views and Play Store presses with placement, guards for DNT, GPC, host and opt-out; verify with Playwright that a page view sends one beacon to `/stats/matomo.php` and that a hero, header, sticky and plans press each send one with their placement, and that none is sent on localhost, with GPC, or after opting out
- [x] 3.2 Add the opt-out switch to the privacy page and the measurement paragraph to the website section of `content/pages/{fr,en,es,pt-br}/privacy.md`; verify the switch toggles in the four languages and is reachable and announced with a keyboard and screen reader
- [x] 3.3 Reword the trust strip "0" fact (D5) in four languages; verify `check:content` passes
- [x] 3.4 Verify no cookie and no storage entry from the measurement after browsing five pages without opting out (the only entry is vue-router's scroll positions in `sessionStorage`, kept for the tab and already there before this change), and that the home page JS stays within the seo spec budget (`check:budget`)

## 4. Project context and docs

- [x] 4.1 Update `openspec/config.yaml` context (first-party, consent-exempt measurement) and `deploy/README.md` (`deploy/matomo/setup.sh`, Matomo access, monthly update step); verify `openspec validate --all` passes

## 5. Checks

- [x] 5.1 Lint, typecheck and `nuxt generate` green; home and privacy pages checked in a browser at 375 px and 1440 px; a day of real visits visible in Matomo with Play Store presses by placement (2026-12-04: lint, typecheck, tests, `nuxt generate` and `check:budget` green after merging `main`; home, privacy and What's new pages checked at 375 px and 1440 px, no console error, no horizontal overflow; the day of real visits waits for Matomo; live since 2026-12-04 17:40 UTC (#11): a browser visit to `https://caissio.app/` sent one page view and one `Play Store / press / header` event, both 204, no cookie; the press first opened a second visit, fixed in #12 by sending the page's `lang` with it, after which both land in one visit; the test visits were deleted through Matomo's GDPR tool; 2026-12-06: Matomo holds real visits every day since go-live, 15 on 2026-12-05 with that day's reports archived, Events included, and one `Play Store / press / sticky` event; no other placement pressed yet)
