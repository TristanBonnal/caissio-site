# Tasks

## 1. Statistics server

- [ ] 1.1 Add Matomo to `deploy/` (packages, nginx vhost `stats.caissio.app`, PHP-FPM pool, MariaDB user, archiving timer, backup timer) and to `deploy/setup.sh`; verify a second run of the setup changes nothing and `nginx -t` passes
- [ ] 1.2 On the Pi: DNS record and certificate for `stats.caissio.app`, Matomo install, admin with two-factor login, site `https://caissio.app` created, CNIL compliance mode on, raw data deletion at 13 months, browser archiving off; verify the compliance page reports every criterion as met
- [ ] 1.3 Fill `deploy/matomo/cnil-self-assessment.md` from the CNIL grid; verify every line has an answer and a setting or reason

## 2. Same-origin endpoint

- [ ] 2.1 Add `location = /stats/matomo.php` to the `caissio.app` nginx config (D3) with Matomo's proxy header setting; verify with `curl` that a test hit is recorded and that `/stats/` serves nothing else (404 on `/stats/index.php`)

## 3. Site code

- [ ] 3.1 Write the tracker plugin (D2, D4): page views and Play Store presses with placement, guards for DNT, GPC, host and opt-out; verify with Playwright that a page view and a hero press each send one beacon to `/stats/matomo.php`, and that none is sent on localhost, with GPC, or after opting out
- [ ] 3.2 Add the opt-out switch to the privacy page and the measurement paragraph to the website section of `content/pages/{fr,en,es,pt-br}/privacy.md`; verify the switch toggles in the four languages and is reachable and announced with a keyboard and screen reader
- [ ] 3.3 Reword the trust strip "0" fact (D5) in four languages; verify `check:content` passes
- [ ] 3.4 Verify no cookie and no storage entry after browsing five pages without opting out, and that the home page JS stays ≤ 140 KB gzipped

## 4. Project context and docs

- [ ] 4.1 Update `openspec/config.yaml` context (first-party, consent-exempt measurement) and `deploy/README.md` (Matomo access, monthly update step); verify `openspec validate --all` passes

## 5. Checks

- [ ] 5.1 Lint, typecheck and `nuxt generate` green; Lighthouse mobile ≥ 95 on every category for the home page in each language; home and privacy pages checked in a browser at 375 px and 1440 px; a day of real visits visible in Matomo with Play Store presses by placement
