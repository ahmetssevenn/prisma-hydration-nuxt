<script setup lang="ts">
/** ATOM: slider sayfa noktası; aktifken uzun siyah bir hap şeklini alır. */
withDefaults(defineProps<{ active?: boolean; variant?: 'light' | 'dark' | 'muted'; label: string }>(), { variant: 'light' })
</script>

<template>
  <button type="button" class="slider-dot" :class="[`slider-dot--${variant}`, { 'is-active': active }]" :aria-label="label" :aria-current="active || undefined" />
</template>

<style scoped>
.slider-dot {
  display: block;
  width: 8px;
  height: 8px;
  margin: 0 8px 8px;
  padding: 0;
  border: none;
  border-radius: 50%;
  transition: all 0.2s ease-in-out;
}

.slider-dot--light {
  background-color: #fff;
}

.slider-dot--dark {
  background-color: #c0c0c0;
}

/* Mobildeki swiper noktaları */
.slider-dot--muted {
  background-color: #ccc;
}

.slider-dot.is-active {
  width: 32px;
  border-radius: 10rem;
  background-color: var(--color-primary);
}
</style>
