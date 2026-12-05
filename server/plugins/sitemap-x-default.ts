import { alternatesInHtml, withXDefault } from '../../app/utils/x-default'

// The sitemap's alternates are those each page declares (seo-foundations, design D2). The
// sitemap module guesses alternates from identical paths, which misses articles and pages with
// translated paths, so they are read from the page itself, rendered at build time; its
// x-default already follows the seo spec's rule. The rule alone applies if a page cannot render.
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('sitemap:resolved', async (ctx) => {
    await Promise.all(ctx.urls.map(async (url) => {
      const path = new URL(url.loc, 'https://caissio.app').pathname
      const response = await nitroApp.localFetch(path, { headers: { accept: 'text/html' } })
      const declared = response.ok ? alternatesInHtml(await response.text()) : []
      url.alternatives = declared.length ? declared : withXDefault((url.alternatives ?? []).map(link => ({ ...link, href: String(link.href) })))
    }))
  })
})
