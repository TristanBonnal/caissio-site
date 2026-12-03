<template>
  <div class="phone-frame">
    <div class="phone-screen">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.phone-frame {
  position: relative;
  border-radius: 46px;
  padding: 10px;
  background: linear-gradient(155deg, #1d4659, #0f3040 55%, #0b2533);
  box-shadow:
    inset 0 0 0 1.5px rgb(255 255 255 / 0.08),
    var(--shadow-floating);
}

.phone-screen {
  position: relative;
  overflow: hidden;
  border-radius: 36px;
  aspect-ratio: 800 / 1533;
  background: #fbf2eb;
  isolation: isolate;
}

.phone-screen :deep(img) {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
