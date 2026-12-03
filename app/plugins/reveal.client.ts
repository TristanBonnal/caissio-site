export default defineNuxtPlugin((nuxtApp) => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const observer = prefersReducedMotion
    ? null
    : new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const element = entry.target as HTMLElement
          observer?.unobserve(element)
          element.classList.add('reveal-shown')
          requestAnimationFrame(() => element.classList.remove('reveal-pending'))
        }
      }, { rootMargin: revealRootMargin })

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('reveal', {
    mounted(element, binding) {
      if (!observer) return
      if (binding.value) element.style.setProperty('--reveal-delay', `${binding.value}ms`)
      if (!isBelowFold(element)) return
      element.classList.add('reveal-pending')
      observer.observe(element)
    },
    unmounted(element) {
      observer?.unobserve(element)
    },
  })
})
