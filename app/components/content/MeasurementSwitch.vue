<script setup lang="ts">
// The privacy page's opt-out (design D4 of add-audience-measurement): a real switch that
// stores "off" on this device, or clears the entry when turned back on. Without JavaScript
// nothing is measured, so the fallback is a sentence.
const { t } = useI18n()

const browserRefuses = ref(false)
const isOn = ref(true)

onMounted(() => {
  browserRefuses.value = browserRefusesMeasurement({
    doNotTrack: navigator.doNotTrack,
    globalPrivacyControl: (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl,
  })
  try {
    isOn.value = !browserRefuses.value && localStorage.getItem(measurementStorageKey) !== 'off'
  }
  catch {
    isOn.value = false
  }
})

function toggle() {
  const turnOn = !isOn.value
  try {
    if (turnOn) localStorage.removeItem(measurementStorageKey)
    else localStorage.setItem(measurementStorageKey, 'off')
    isOn.value = turnOn
  }
  catch {
    // Storage refused: nothing can be remembered, so leave the switch as it is.
  }
}
</script>

<template>
  <ClientOnly>
    <div class="measurement-switch">
      <p v-if="browserRefuses" class="text-muted">{{ t('measurement.browserRefuses') }}</p>
      <button
        v-else
        type="button"
        role="switch"
        :aria-checked="isOn"
        class="measurement-toggle"
        @click="toggle"
      >
        <span class="measurement-track" aria-hidden="true"><span class="measurement-thumb" /></span>
        <span class="measurement-text">
          <span>{{ t('measurement.label') }}</span>
          <span class="measurement-state text-muted" aria-hidden="true">{{ isOn ? t('measurement.on') : t('measurement.off') }}</span>
        </span>
      </button>
    </div>
    <template #fallback>
      <p class="text-muted">{{ t('measurement.noScript') }}</p>
    </template>
  </ClientOnly>
</template>

<style scoped>
.measurement-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 44px;
  padding: 0.5rem 1rem 0.5rem 0.75rem;
  border-radius: 16px;
  background: var(--color-surface);
  color: var(--color-ink);
  font-weight: 600;
  text-align: start;
}

.measurement-text {
  display: flex;
  flex-direction: column;
  line-height: 1.35;
}

.measurement-state {
  font-size: 0.875rem;
  font-weight: 400;
}

.measurement-track {
  position: relative;
  flex: none;
  width: 2.75rem;
  height: 1.5rem;
  border-radius: 999px;
  box-shadow: inset 0 0 0 2px var(--color-muted);
  transition: background-color 150ms ease, box-shadow 150ms ease;
}

/* Off: an outlined track and a muted thumb; on: a filled track, the thumb on the other side. */
.measurement-thumb {
  position: absolute;
  inset-block-start: 0.3125rem;
  inset-inline-start: 0.3125rem;
  width: 0.875rem;
  height: 0.875rem;
  border-radius: 999px;
  background: var(--color-muted);
  transition: transform 150ms ease, background-color 150ms ease;
}

.measurement-toggle[aria-checked='true'] .measurement-track {
  background: var(--color-primary);
  box-shadow: none;
}

.measurement-toggle[aria-checked='true'] .measurement-thumb {
  background: var(--color-on-primary);
  transform: translateX(1.25rem) scale(1.3);
}

@media (prefers-reduced-motion: reduce) {
  .measurement-track,
  .measurement-thumb {
    transition: none;
  }
}
</style>
