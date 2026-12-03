// Audience measurement (design D2 and D4 of add-audience-measurement): one beacon per page
// shown and one per Play Store press, to the site's own /stats/matomo.php, started once the
// page is interactive and idle. Each send checks the host, the browser's signals and the
// visitor's choice again, so that the privacy page's switch applies at once.
export default defineNuxtPlugin((nuxtApp) => {
  let started = false
  let lastPath = ''

  function storedChoice() {
    try {
      return localStorage.getItem(measurementStorageKey)
    }
    catch {
      return null
    }
  }

  function send(hit: string) {
    const allowed = isMeasurementAllowed({
      hostname: location.hostname,
      doNotTrack: navigator.doNotTrack,
      globalPrivacyControl: (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl,
      storedChoice: storedChoice(),
    })
    if (allowed) navigator.sendBeacon(hit)
  }

  function currentPage(referrer?: string): MeasuredPage {
    return {
      url: location.href,
      title: document.title,
      referrer,
      screen: { width: screen.width, height: screen.height },
      lang: document.documentElement.lang,
    }
  }

  function pageView(referrer?: string) {
    if (location.pathname === lastPath) return
    lastPath = location.pathname
    send(pageViewHitUrl(currentPage(referrer)))
  }

  function onPress(event: MouseEvent) {
    if (event.type === 'auxclick' && event.button !== 1) return
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null
    const placement = link ? playStorePlacement(link.href) : undefined
    if (placement) send(playStorePressHitUrl(currentPage(), placement))
  }

  function start() {
    pageView(document.referrer)
    // The new page's title is written by the head manager after the page has rendered.
    nuxtApp.hook('page:finish', () => {
      requestAnimationFrame(() => setTimeout(() => pageView(), 0))
    })
    document.addEventListener('click', onPress, { capture: true })
    document.addEventListener('auxclick', onPress, { capture: true })
  }

  nuxtApp.hook('app:suspense:resolve', () => {
    if (started) return
    started = true
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 3000 })
    else setTimeout(start, 1)
  })
})
