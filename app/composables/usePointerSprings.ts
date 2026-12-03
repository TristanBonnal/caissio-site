import type { MaybeRefOrGetter } from 'vue'
import { useEventListener } from '@vueuse/core'

const pointerSpring = { stiffness: 140, damping: 22 }
const restThreshold = 0.001

function clampUnit(value: number) {
  return Math.max(-1, Math.min(1, value))
}

export function usePointerSprings(target: MaybeRefOrGetter<HTMLElement | null | undefined>, options: { onFirstEnter?: () => void } = {}) {
  const prefersReducedMotion = useReducedMotion()
  const springs = {
    '--pointer-x': useSpring(0, pointerSpring),
    '--pointer-y': useSpring(0, pointerSpring),
    '--pointer-presence': useSpring(0, pointerSpring),
  }
  let hasEntered = false

  function isAnimatedMouse(event: PointerEvent) {
    return event.pointerType === 'mouse' && !prefersReducedMotion.value
  }

  function writeProperties() {
    const element = toValue(target)
    if (!element) return
    const atRest = Object.values(springs).every(spring => Math.abs(spring.get()) < restThreshold)
    for (const [property, spring] of Object.entries(springs)) {
      if (atRest) element.style.removeProperty(property)
      else element.style.setProperty(property, spring.get().toFixed(4))
    }
    element.toggleAttribute('data-pointer-active', !atRest)
  }

  for (const spring of Object.values(springs)) {
    useMotionValueEvent(spring, 'change', writeProperties)
    useMotionValueEvent(spring, 'animationComplete', writeProperties)
  }

  useEventListener(target, 'pointermove', (event: PointerEvent) => {
    const element = toValue(target)
    if (!element || !isAnimatedMouse(event)) return
    if (!hasEntered) {
      hasEntered = true
      options.onFirstEnter?.()
    }
    const bounds = element.getBoundingClientRect()
    springs['--pointer-x'].set(clampUnit(((event.clientX - bounds.left) / bounds.width) * 2 - 1))
    springs['--pointer-y'].set(clampUnit(((event.clientY - bounds.top) / bounds.height) * 2 - 1))
    springs['--pointer-presence'].set(1)
  })

  useEventListener(target, 'pointerleave', () => {
    for (const spring of Object.values(springs)) spring.set(0)
  })
}
