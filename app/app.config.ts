export default defineAppConfig({
  playStore: {
    packageName: 'fr.tristan.caissio',
    // true sends download links to the open testing opt-in page instead of the store listing.
    openTesting: false,
  },
  pricing: {
    currency: 'EUR',
    yearly: 19.99,
    monthly: 3.99,
    lifetime: 49.99,
    trialDays: 7,
    yearlySavingPercent: 58,
  },
  publisher: {
    name: 'Tristan Bonnal',
    email: 'contact@caissio.app',
    copyrightYear: 2026,
    licenseUrl: 'https://www.gnu.org/licenses/gpl-3.0.html',
  },
})
