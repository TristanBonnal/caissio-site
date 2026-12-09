import tailwindcss from '@tailwindcss/vite'
import { legalHostFromEnv } from './scripts/legal-host.mjs'
import { themeHeadScript } from './app/utils/theme'

const siteUrl = 'https://caissio.app'

const latinUnicodeRangeStart = 'U+0000-00FF'

function preloadLatinFace(weight: number) {
  return (_family: string, font: { weight?: unknown, unicodeRange?: string[] }) =>
    font.weight === weight && font.unicodeRange?.[0] === latinUnicodeRangeStart
}

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxtjs/i18n',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-schema-org',
    'nuxt-seo-utils',
    'nuxt-og-image',
    '@nuxt/content',
    'motion-v/nuxt',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
    // The legal notice's host details, baked into its page at build time (see scripts/legal-host.mjs).
    define: { __LEGAL_HOST__: JSON.stringify(legalHostFromEnv()) },
  },

  app: {
    head: {
      htmlAttrs: { dir: 'ltr' },
      meta: [
        { name: 'color-scheme', content: 'light dark' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      // Applies the visitor's stored theme before the first paint (add-theme-toggle, design D2).
      script: [{ innerHTML: themeHeadScript, tagPosition: 'head' }],
    },
  },

  features: {
    inlineStyles: true,
  },

  experimental: {
    defaults: {
      nuxtLink: { trailingSlash: 'append' },
    },
  },

  site: {
    url: siteUrl,
    name: 'Caïssio',
    defaultLocale: 'fr',
    trailingSlash: true,
  },

  i18n: {
    baseUrl: siteUrl,
    strategy: 'prefix_except_default',
    defaultLocale: 'fr',
    detectBrowserLanguage: false,
    trailingSlash: true,
    // Pages with a translated path declare it in definePageMeta({ i18n: { paths } }) (seo-foundations D1).
    customRoutes: 'meta',
    experimental: { strictSeo: true },
    // No <i18n-t> or v-t in the app, so vue-i18n's global components stay out of the bundle.
    // Keep the message compiler: messages fetched at runtime with placeholders ({date}) need it.
    bundle: { fullInstall: false },
    // hreflang and <html lang> keep the bare language; og:locale gets its territory from ogLocale
    // (seo-audit-fixes, design D2, app/plugins/og-locale.ts).
    locales: [
      { code: 'fr', language: 'fr', ogLocale: 'fr_FR', name: 'Français', file: 'fr.json' },
      { code: 'en', language: 'en', ogLocale: 'en_US', name: 'English', file: 'en.json' },
      { code: 'es', language: 'es', ogLocale: 'es_ES', name: 'Español', file: 'es.json' },
      { code: 'pt-br', language: 'pt-BR', ogLocale: 'pt_BR', name: 'Português', file: 'pt-br.json' },
      { code: 'de', language: 'de', ogLocale: 'de_DE', name: 'Deutsch', file: 'de.json' },
    ],
  },

  fonts: {
    defaults: {
      subsets: ['latin', 'latin-ext'],
      styles: ['normal'],
    },
    families: [
      { name: 'Lexend', provider: 'npm', weights: [500, 600, 700], global: true, preload: preloadLatinFace(700) },
      { name: 'Nunito', provider: 'npm', weights: [400, 600, 700], preload: preloadLatinFace(400) },
    ],
  },

  image: {
    format: ['avif', 'webp'],
    quality: 80,
  },

  content: {
    experimental: { nativeSqlite: true },
  },

  // Prose components are registered globally, so they would ship in the entry chunk of every
  // page; articles and legal pages render plain HTML tags styled by `.prose-site` instead.
  mdc: {
    components: { prose: false },
  },

  sitemap: {
    exclude: ['/privacy.html', '/404', '/200'],
    autoLastmod: true,
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'Caïssio',
      url: siteUrl,
      logo: `${siteUrl}/logo-512.png`,
    },
  },

  ogImage: {
    zeroRuntime: true,
    defaults: { width: 1200, height: 630 },
    // Images render at build time only (zeroRuntime): the default 15 s per image is too short
    // when ~150 render in parallel on a Windows machine, and the prerender then fails.
    security: { renderTimeout: 60_000 },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/en/', '/es/', '/pt-br/', '/de/', '/sitemap.xml', '/robots.txt'],
      failOnError: true,
    },
  },

  typescript: {
    strict: true,
  },
})
