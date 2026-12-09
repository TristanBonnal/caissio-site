<script setup lang="ts">
// Common questions after an article or a hub (seo-quick-wins D3), with the opening pages' markup.
defineProps<{ title: string, items: { q: string, a: string }[], headingId: string }>()
</script>

<template>
  <section class="prose-site mt-16" :aria-labelledby="headingId">
    <h2 :id="headingId">{{ title }}</h2>
    <template v-for="item in items" :key="item.q">
      <h3>{{ item.q }}</h3>
      <p>{{ item.a }}</p>
    </template>
  </section>
</template>
