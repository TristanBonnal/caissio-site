<script setup lang="ts">
withDefaults(defineProps<{ placement?: 'header' | 'footer' }>(), { placement: 'header' })

const { t, locale } = useI18n()
const localeLinks = await useLocaleLinks()
const menu = useTemplateRef<HTMLDetailsElement>('menu')
const route = useRoute()

watch(() => route.fullPath, () => menu.value?.removeAttribute('open'))
</script>

<template>
  <nav v-if="placement === 'footer'" :aria-label="t('nav.language')">
    <ul class="flex flex-wrap gap-x-4 gap-y-2">
      <li v-for="link in localeLinks" :key="link.code">
        <NuxtLink
          :to="link.path"
          :hreflang="link.language"
          :lang="link.language"
          :aria-current="link.isCurrent ? 'true' : undefined"
          class="text-muted underline-offset-4 hover:underline aria-[current]:font-semibold aria-[current]:text-ink"
        >
          {{ link.name }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
  <details v-else ref="menu" class="language-menu relative">
    <summary
      class="flex h-10 cursor-pointer list-none items-center gap-1.5 rounded-button px-3 font-display text-sm font-semibold text-ink hover:bg-tint"
      :aria-label="t('nav.language')"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5 max-sm:hidden" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9s-1.3 6.2-3.8 9c-2.5-2.8-3.8-5.8-3.8-9S9.5 5.8 12 3Z" /></svg>
      <span class="uppercase">{{ locale === 'pt-br' ? 'pt' : locale }}</span>
    </summary>
    <ul class="card absolute right-0 z-50 mt-2 w-44 p-1.5" style="box-shadow: var(--shadow-raised)">
      <li v-for="link in localeLinks" :key="link.code">
        <NuxtLink
          :to="link.path"
          :hreflang="link.language"
          :lang="link.language"
          :aria-current="link.isCurrent ? 'true' : undefined"
          class="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-tint aria-[current]:font-semibold"
        >
          {{ link.name }}
          <svg v-if="link.isCurrent" aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4 text-highlight" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7" /></svg>
        </NuxtLink>
      </li>
    </ul>
  </details>
</template>

<style scoped>
.language-menu summary::-webkit-details-marker {
  display: none;
}
</style>
