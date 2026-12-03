<script setup lang="ts">
const { title = 'Caïssio', subtitle = '' } = defineProps<{ title?: string, subtitle?: string }>()
</script>

<template>
  <div class="flex h-full w-full flex-col justify-between p-[72px]" style="background-color: #fbf2eb; background-image: radial-gradient(900px 520px at 100% 0%, #f3ddd0, #fbf2eb)">
    <div class="flex items-center">
      <div class="flex h-[72px] w-[72px] items-center justify-center rounded-[20px]" style="background-color: #0f3040">
        <div class="h-[26px] w-[26px] rounded-full" style="background-color: #d99b7f" />
      </div>
      <div class="ml-6 text-[44px] font-bold" style="color: #0f3040; font-family: Lexend">Caïssio</div>
    </div>
    <div class="flex flex-col">
      <div class="text-[64px] font-bold leading-[1.1]" style="color: #0f3040; font-family: Lexend">{{ title }}</div>
      <div v-if="subtitle" class="mt-6 text-[30px]" style="color: #87544a; font-family: Lexend">{{ subtitle }}</div>
    </div>
  </div>
</template>
