export function useDownloadAnchors() {
  const visibleAnchors = useState<string[]>('visible-download-anchors', () => [])

  function forgetAnchor(placement: string) {
    visibleAnchors.value = visibleAnchors.value.filter(anchor => anchor !== placement)
  }

  function trackDownloadAnchor(element: HTMLElement, placement: string) {
    const observer = new IntersectionObserver(([entry]) => {
      forgetAnchor(placement)
      if (entry?.isIntersecting) visibleAnchors.value = [...visibleAnchors.value, placement]
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      forgetAnchor(placement)
    }
  }

  const isAnyAnchorVisible = computed(() => visibleAnchors.value.length > 0)

  return { trackDownloadAnchor, isAnyAnchorVisible }
}
