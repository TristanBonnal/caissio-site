<script setup lang="ts">
// A position drawn as the site's diagrams are (scripts/diagram.mjs): the app's Harbor board,
// coordinates, and Caïssio's pieces, served from /tools/pieces/ for the finder only.
const props = defineProps<{ fen: string, label: string }>()

const colors = { light: '#F7E8DE', dark: '#A5A7B5' }
const files = 'abcdefgh'

const pieces = computed(() => props.fen.split(' ')[0]!.split('/').flatMap((row, rank) => {
  let file = 0
  return [...row].flatMap((symbol) => {
    if (/\d/.test(symbol)) {
      file += Number(symbol)
      return []
    }
    const color = symbol === symbol.toUpperCase() ? 'w' : 'b'
    return [{ id: `${files[file]}${8 - rank}`, x: file++ * 72, y: rank * 72, src: `/tools/pieces/${color}${symbol.toUpperCase()}.webp` }]
  })
}))
</script>

<template>
  <svg viewBox="0 0 576 576" role="img" :aria-label="label" class="block h-auto w-full rounded-button">
    <template v-for="rank in 8" :key="rank">
      <rect
        v-for="file in 8"
        :key="file"
        :x="(file - 1) * 72"
        :y="(rank - 1) * 72"
        width="72"
        height="72"
        :fill="(rank + file) % 2 === 0 ? colors.light : colors.dark"
      />
    </template>
    <text v-for="(file, index) in files" :key="file" :x="index * 72 + 66" y="570" font-size="13" text-anchor="end" :fill="index % 2 === 0 ? colors.light : colors.dark" font-family="Nunito, sans-serif" font-weight="700">{{ file }}</text>
    <text v-for="rank in 8" :key="`r${rank}`" x="4" :y="(8 - rank) * 72 + 16" font-size="13" :fill="rank % 2 === 0 ? colors.dark : colors.light" font-family="Nunito, sans-serif" font-weight="700">{{ rank }}</text>
    <image v-for="piece in pieces" :key="piece.id" :href="piece.src" :x="piece.x" :y="piece.y" width="72" height="72" />
  </svg>
</template>
