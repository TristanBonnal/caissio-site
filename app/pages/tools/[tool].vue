<script setup lang="ts">
import { toolFromSlug, toolSlug } from '~/utils/tools'

definePageMeta({
  i18n: { paths: { 'fr': '/outils/[tool]', 'en': '/tools/[tool]', 'es': '/herramientas/[tool]', 'pt-br': '/ferramentas/[tool]', 'de': '/tools/[tool]' } },
})

const { locale } = useI18n()
const route = useRoute()
const tool = toolFromSlug(String(route.params.tool), locale.value)

if (!tool) {
  throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
}

const setI18nParams = useSetI18nParams()
setI18nParams(Object.fromEntries(siteLocales.map(code => [code, { tool: toolSlug(tool, code) }])))
</script>

<template>
  <ToolPage v-if="tool" :tool="tool" />
</template>
