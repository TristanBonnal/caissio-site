<script setup lang="ts">
const { t } = useI18n()
const questions = useFaqItems()
</script>

<template>
  <section id="faq" class="container-site pt-28 sm:pt-36" aria-labelledby="faq-title">
    <h2 id="faq-title" v-reveal class="text-center text-3xl font-bold sm:text-[2.6rem]">{{ t('faq.title') }}</h2>
    <div class="mx-auto mt-12 max-w-3xl space-y-3">
      <details v-for="item in questions" :key="item.question" v-reveal class="faq-item card group px-5 sm:px-6">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg font-semibold">
          <h3 class="text-lg font-semibold">{{ item.question }}</h3>
          <svg aria-hidden="true" viewBox="0 0 24 24" class="faq-chevron h-5 w-5 shrink-0 text-highlight" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </summary>
        <p class="pb-5 text-muted">{{ item.answer }}</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-chevron {
  transition: transform 240ms var(--ease-out-soft);
}

.faq-item[open] .faq-chevron {
  transform: rotate(180deg);
}

@media (prefers-reduced-motion: no-preference) {
  .faq-item::details-content {
    block-size: 0;
    overflow: hidden;
    transition: block-size 280ms var(--ease-out-soft), content-visibility 280ms allow-discrete;
  }

  .faq-item[open]::details-content {
    block-size: auto;
  }
}

:global(:root) {
  interpolate-size: allow-keywords;
}
</style>
