export default defineAppConfig({
  playStore: {
    packageName: 'fr.tristan.caissio',
    baseUrl: 'https://play.google.com/store/apps/details',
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
    email: 'bonnal.tristan91@gmail.com',
    copyrightYear: 2026,
    licenseUrl: 'https://www.gnu.org/licenses/gpl-3.0.html',
  },
  // Shown in the legal notice once name, address and phone are all set; publication
  // (scripts/check-host.mjs) refuses to go live without them.
  host: { name: '', address: '', phone: '' },
})
