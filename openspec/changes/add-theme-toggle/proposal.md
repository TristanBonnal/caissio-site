# Proposal

## Why

The site follows only the system's light or dark setting. A visitor who reads in a dark room on a light phone, or who wants to see the cosy dark theme the app also offers, has no way to switch. A toggle lets them choose, as they can in the app.

## What Changes

- A sun/moon button in the header, on every page and at every width, switches the site between light and dark at once.
- A first visit still follows the system. Once the visitor switches, the choice is remembered on their device and applied on every later page before anything paints, with no flash of the other theme.
- Switching back to the theme the system asks for forgets the choice, so the site follows the system again.
- The privacy policy lists the theme choice among what the browser remembers, in the four languages.
- **BREAKING** for the spec only: the visual-design requirement "no theme toggle" is replaced.

Out of scope: a third "system" state in the toggle, a theme per page or per section, animating the switch, measuring toggle presses in Matomo, and the dark variants of the app screenshots (they stay as captured).

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `visual-design`: the "Dark theme" requirement now allows a remembered visitor choice over the system setting, and a new requirement describes the toggle.

## Impact

- Header (all pages): a new icon button beside the language menu.
- Global CSS: the light and dark colours resolve from the chosen theme rather than only from the system's setting; the two components with their own dark tweaks (hero reflection, final call-to-action border) follow it too.
- Document head: a tiny inline script that applies the stored choice before first paint; its hash enters the Content-Security-Policy through the existing `build:csp` step. The `theme-color` meta follows the chosen theme.
- Locales: labels of the button in the four languages; privacy page text in the four languages.
- No new dependency, no cookie, nothing sent anywhere.
