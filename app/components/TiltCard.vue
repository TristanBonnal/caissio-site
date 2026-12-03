<script setup lang="ts">
const cardElement = useTemplateRef<HTMLElement>('card')
usePointerSprings(cardElement)
</script>

<template>
  <div ref="card" class="tilt-card">
    <slot />
  </div>
</template>

<style scoped>
.tilt-card {
  --pointer-x: 0;
  --pointer-y: 0;
}

.tilt-card[data-pointer-active] {
  transform: perspective(700px) rotateX(calc(var(--pointer-y) * -8deg)) rotateY(calc(var(--pointer-x) * 8deg));
}
</style>
