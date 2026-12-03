<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section class="container-site pt-28 sm:pt-36" aria-labelledby="final-title">
    <div v-reveal class="final-card relative overflow-hidden rounded-[32px] px-6 py-14 text-center sm:px-12 sm:py-20">
      <div class="mx-auto mb-6 h-14 w-14" aria-hidden="true"><img src="/favicon.svg" alt="" width="56" height="56" class="h-14 w-14 rounded-2xl"></div>
      <h2 id="final-title" class="mx-auto max-w-2xl text-3xl font-bold text-[#fbf2eb] sm:text-[2.6rem] sm:leading-tight">{{ t('final.title') }}</h2>
      <p class="mx-auto mt-4 max-w-xl text-lg text-[#e9d7cb]">{{ t('final.text') }}</p>
      <div class="mt-8 flex justify-center">
        <PlayBadge placement="final" size="lg" track-visibility />
      </div>
    </div>
  </section>
</template>

<style scoped>
.final-card {
  background:
    radial-gradient(36rem 20rem at 85% 0%, rgb(217 155 127 / 0.35), transparent 70%),
    radial-gradient(30rem 18rem at 0% 100%, rgb(70 138 170 / 0.3), transparent 70%),
    #0f3040;
  box-shadow: var(--shadow-floating);
}

@media (prefers-color-scheme: dark) {
  .final-card {
    border: 1px solid var(--c-line);
  }
}
</style>
