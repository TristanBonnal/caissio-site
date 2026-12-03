<script setup lang="ts">
import { heroScreens } from '~/utils/siteContent'

const { t } = useI18n()
const heroElement = useTemplateRef<HTMLElement>('hero')
const phoneElement = useTemplateRef<HTMLElement>('phone')

const maxTiltDegrees = 6
const easingFactor = 0.12
const settleThresholdDegrees = 0.02
const targetTilt = { x: 0, y: 0 }
const currentTilt = { x: 0, y: 0 }
let animationFrame = 0
let pointerInside = false

function isMousePointer(event: PointerEvent) {
  return event.pointerType === 'mouse' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function applyTilt(phone: HTMLElement) {
  const atRest = currentTilt.x === 0 && currentTilt.y === 0
  phone.style.transform = atRest
    ? ''
    : `perspective(1200px) rotateX(${currentTilt.x.toFixed(3)}deg) rotateY(${currentTilt.y.toFixed(3)}deg)`
  if (atRest && !pointerInside) phone.style.willChange = ''
}

function easeTowardTarget() {
  const phone = phoneElement.value
  if (!phone) {
    animationFrame = 0
    return
  }
  currentTilt.x += (targetTilt.x - currentTilt.x) * easingFactor
  currentTilt.y += (targetTilt.y - currentTilt.y) * easingFactor
  const settled = Math.abs(targetTilt.x - currentTilt.x) < settleThresholdDegrees
    && Math.abs(targetTilt.y - currentTilt.y) < settleThresholdDegrees
  if (settled) {
    currentTilt.x = targetTilt.x
    currentTilt.y = targetTilt.y
  }
  applyTilt(phone)
  animationFrame = settled ? 0 : requestAnimationFrame(easeTowardTarget)
}

function startEasing() {
  if (!animationFrame) animationFrame = requestAnimationFrame(easeTowardTarget)
}

function onPointerEnter(event: PointerEvent) {
  if (!isMousePointer(event) || !phoneElement.value) return
  pointerInside = true
  phoneElement.value.style.willChange = 'transform'
}

function onPointerMove(event: PointerEvent) {
  if (!isMousePointer(event) || !heroElement.value) return
  if (!pointerInside) onPointerEnter(event)
  const bounds = heroElement.value.getBoundingClientRect()
  const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5
  const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5
  targetTilt.y = relativeX * maxTiltDegrees * 2
  targetTilt.x = -relativeY * maxTiltDegrees * 2
  startEasing()
}

function onPointerLeave() {
  pointerInside = false
  targetTilt.x = 0
  targetTilt.y = 0
  startEasing()
}

onBeforeUnmount(() => cancelAnimationFrame(animationFrame))
</script>

<template>
  <section ref="hero" class="hero relative" aria-labelledby="hero-title" @pointerenter="onPointerEnter" @pointermove="onPointerMove" @pointerleave="onPointerLeave">
    <div class="hero-glow" aria-hidden="true" />
    <div class="container-site grid items-center gap-12 pt-8 pb-16 md:grid-cols-[1.15fr_1fr] md:pt-16 lg:gap-16 lg:pb-24">
      <div class="hero-copy">
        <p class="pill mb-5 gap-1.5 px-3 py-1 text-[13px]">
          <span class="h-1.5 w-1.5 rounded-full bg-soft" aria-hidden="true" />
          {{ t('hero.eyebrow') }}
        </p>
        <h1 id="hero-title" class="text-[2.1rem] leading-[1.12] font-bold sm:text-5xl lg:text-[3.6rem]">
          {{ t('hero.title') }}
        </h1>
        <p class="mt-5 max-w-xl text-lg text-muted sm:text-xl">
          {{ t('hero.subtitle') }}
        </p>
        <div class="mt-8 flex flex-col items-start gap-4">
          <PlayBadge placement="hero" size="lg" track-visibility />
          <p class="font-display text-sm font-medium text-muted">{{ t('hero.perks') }}</p>
        </div>
      </div>

      <div class="hero-visual relative mx-auto w-full max-w-[300px] sm:max-w-[320px]">
        <div ref="phone" class="hero-phone">
          <PhoneFrame>
            <div class="hero-screens">
              <div v-for="(screen, index) in heroScreens" :key="screen" class="hero-screen" :style="{ '--screen-index': index }">
                <AppScreen
                  :name="screen"
                  :alt="index === 0 ? t('hero.phoneAlt') : ''"
                  :priority="index === 0"
                  sizes="280px sm:300px"
                />
              </div>
            </div>
          </PhoneFrame>
        </div>

        <div class="float-card float-memory card" aria-hidden="true">
          <span class="text-xs font-semibold text-muted">{{ t('hero.floatMemory') }}</span>
          <span class="flex items-end gap-2">
            <span class="font-display text-2xl font-bold">{{ t('hero.floatMemoryValue') }}</span>
            <svg viewBox="0 0 60 20" class="mb-1.5 h-4 w-14 text-soft" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 15 12 9l8 4 10-8 9 5 9-6 10 3" /></svg>
          </span>
        </div>
        <div class="float-card float-streak card" aria-hidden="true">
          <svg viewBox="0 0 24 24" class="h-6 w-6 text-highlight" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c3.9 0 6.5-2.6 6.5-6.3 0-3.3-2.2-5.7-3.6-7.5-.4 1.6-1.3 2.8-2.6 3.4.3-3-1-5.8-3.5-7.6.2 2.8-1.2 4.6-2.6 6.3C5 11 4.5 12.8 4.5 14.7 4.5 18.4 7.6 21 12 21Z" /></svg>
          <span class="leading-tight">
            <span class="block font-display text-lg font-bold">{{ t('hero.floatStreakValue') }}</span>
            <span class="block text-xs text-muted">{{ t('hero.floatStreak') }}</span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-glow {
  position: absolute;
  inset: -10% 0 auto;
  height: 120%;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(40rem 26rem at 78% 30%, var(--c-glow), transparent 70%),
    radial-gradient(30rem 22rem at 10% 80%, color-mix(in srgb, var(--c-surface) 80%, transparent), transparent 70%);
}

.hero-screens {
  position: relative;
  width: 100%;
  height: 100%;
}

.hero-screen {
  position: absolute;
  inset: 0;
}

.hero-screen:first-child {
  position: relative;
}

.hero-screen:not(:first-child) {
  opacity: 0;
}

.float-card {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.7rem 0.95rem;
  box-shadow: var(--shadow-raised);
}

.float-memory {
  left: -18%;
  top: 22%;
  flex-direction: column;
  align-items: flex-start;
  gap: 0;
}

.float-streak {
  right: -14%;
  bottom: 18%;
}

@media (max-width: 420px) {
  .float-memory {
    left: -6%;
  }

  .float-streak {
    right: -6%;
  }
}

@media (min-width: 768px) and (max-width: 879px) {
  .float-streak {
    right: -6%;
  }
}

@keyframes screen-cycle {
  0% {
    opacity: 0;
  }
  5%, 33.3% {
    opacity: 1;
  }
  38%, 100% {
    opacity: 0;
  }
}

@keyframes float-drift {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .hero-screen:not(:first-child) {
    animation: screen-cycle 13.5s ease-in-out infinite backwards;
    animation-delay: calc(var(--screen-index) * 4.5s);
  }

  .float-memory {
    animation: float-drift 6s ease-in-out infinite;
  }

  .float-streak {
    animation: float-drift 7s ease-in-out -2.5s infinite;
  }
}
</style>
