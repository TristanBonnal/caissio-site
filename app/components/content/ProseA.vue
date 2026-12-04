<script setup lang="ts">
// Markdown links: links to other sites open in a new tab, announced to screen readers.
// The Markdown parser already marks them rel="nofollow"; noopener is added to it.
defineOptions({ inheritAttrs: false })
const props = defineProps<{ href?: string, target?: string, rel?: string }>()
const { t } = useI18n()
const external = computed(() => isExternalLink(props.href ?? ''))
const externalRel = computed(() => [...new Set([...(props.rel ?? '').split(/\s+/).filter(Boolean), 'noopener'])].join(' '))
</script>

<template>
  <a v-if="external" v-bind="$attrs" :href="href" target="_blank" :rel="externalRel"><slot /><span class="sr-only">{{ ' ' + t('nav.newTab') }}</span></a>
  <NuxtLink v-else v-bind="$attrs" :href="href" :target="target" :rel="rel"><slot /></NuxtLink>
</template>
