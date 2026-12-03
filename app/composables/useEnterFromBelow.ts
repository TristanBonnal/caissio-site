import type { MaybeRefOrGetter } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

export function useEnterFromBelow(target: MaybeRefOrGetter<HTMLElement | SVGElement | null | undefined>, onEnter: () => void) {
  const prefersReducedMotion = useReducedMotion()
  const isArmed = ref(false)

  onMounted(() => {
    const element = toValue(target)
    isArmed.value = !!element && !prefersReducedMotion.value && isBelowFold(element)
  })

  const { stop } = useIntersectionObserver(target, ([entry]) => {
    if (!isArmed.value || !entry?.isIntersecting) return
    isArmed.value = false
    stop()
    onEnter()
  }, { rootMargin: revealRootMargin })

  return { isArmed }
}
