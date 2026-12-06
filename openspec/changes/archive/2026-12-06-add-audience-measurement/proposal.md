# Proposal

## Why

Once the site is online there is no way to know which pages bring visitors, which languages they read, or which Play Store button they press, so choices about articles, copy and layout are blind. A self-hosted Matomo set up for the CNIL consent exemption measures this without cookies, without a consent banner and without any third party.

## What Changes

- Visitors see no cookie banner and no third-party request: the site sends an anonymous hit to its own server for each page view and each press on a Play Store button, and nothing when their browser asks not to be tracked or when they turn measurement off on the privacy page.
- The privacy policy's website section explains what is measured, by whom, how long it is kept, and offers the switch to turn it off.
- The maintainer reads the statistics at `https://stats.caissio.app/` (Matomo, behind its own login): visits per page and language, referrers, Play Store presses per button position.
- The trust strip's "no tracker" now says explicitly that it is the app that has none.

Out of scope: heatmaps, session recordings, A/B tests, goals or funnels beyond Play Store presses, measuring inside the app (the app keeps its no-tracker promise), Matomo for any other site.

## Capabilities

### New Capabilities
- `audience-measurement`: what the site measures, how it stays exempt from consent, first-party and light, and how a visitor turns it off.

### Modified Capabilities
- `legal-pages`: the privacy policy discloses the audience measurement and offers the opt-out switch.
- `landing-page`: the trust strip's "no tracker" fact is about the app.

## Impact

- Pi (after `host-on-raspberry-pi`): Matomo 5 at `stats.caissio.app` on the existing PHP 8.3-FPM (a pool of its own) and MariaDB, an Apache virtual host with its certificate (CNAME `stats` at OVH), archiving and backup timers, installed by its own `deploy/matomo/setup.sh`; on the `caissio.app` virtual host, `/stats/matomo.php` alone is run by Matomo's PHP-FPM pool.
- Site code: a small tracker module (no Matomo script), opt-out switch on the privacy page, privacy copy and trust strip label in four languages.
- `deploy/` config and README; `openspec/config.yaml` context ("no tracker" becomes "no third-party tracker; first-party consent-exempt measurement").
