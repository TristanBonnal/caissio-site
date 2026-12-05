<script setup lang="ts">
// The author section of the About page: its anchor (about.authorAnchor) is the target of
// article bylines and of the maintainer's Person url; the profiles come from app.config.ts.
const { t } = useI18n()
const { publisher } = useAppConfig()
</script>

<template>
  <section :id="t('about.authorAnchor')">
    <slot />
    <p v-if="publisher.profiles.length">
      {{ t('about.profiles') }}
      <template v-for="(url, index) in publisher.profiles" :key="url">
        <template v-if="index">, </template>
        <a :href="url" target="_blank" rel="me noopener">{{ url.replace(/^https?:\/\//, '') }}<span class="sr-only">{{ ' ' + t('nav.newTab') }}</span></a>
      </template>
    </p>
  </section>
</template>
