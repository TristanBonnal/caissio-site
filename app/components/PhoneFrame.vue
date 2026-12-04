<template>
  <div class="phone">
    <div class="phone-frame">
      <div class="phone-screen">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
/*
 * The Galaxy S26 (SM-S942B), unbranded (design D2 of frame-phones-as-s26): a 1080 x 2340 screen
 * with corners of 84 px at that scale, in a 71.7 x 149.6 mm body whose active area is about
 * 67.1 x 145.3 mm, so even bezels of about 3.4 % of the screen's width. Sizes are in container
 * units of the phone's width, so they hold at every size.
 */
.phone {
  container-type: inline-size;
  --bezel: round(down, 3.2cqi, 1px); /* whole pixels keep the screenshot sharp */
  --screen-radius: calc((100cqi - 2 * var(--bezel)) * 84 / 1080);
}

.phone-frame {
  position: relative;
  border-radius: calc(var(--screen-radius) + var(--bezel));
  padding: var(--bezel);
  background: linear-gradient(155deg, #1d4659, #0f3040 55%, #0b2533);
  box-shadow:
    inset 0 0 0 1.5px rgb(255 255 255 / 0.08),
    var(--shadow-floating);
}

/* The volume rocker and the power key, on the right edge. */
.phone-frame::before,
.phone-frame::after {
  content: "";
  position: absolute;
  right: -0.9cqi;
  width: 1.1cqi;
  border-radius: 0 1cqi 1cqi 0;
  background: linear-gradient(90deg, #0b2533, #1d4659);
}

.phone-frame::before {
  top: 17%;
  height: 10%;
}

.phone-frame::after {
  top: 30%;
  height: 6%;
}

.phone-screen {
  position: relative;
  overflow: hidden;
  border-radius: var(--screen-radius);
  aspect-ratio: 1080 / 2340;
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
