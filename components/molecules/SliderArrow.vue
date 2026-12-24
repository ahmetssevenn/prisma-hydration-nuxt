<script setup lang="ts">
/** MOLEKÜL: slider oku. Atom: BaseIcon. */
const props = withDefaults(defineProps<{ direction: 'prev' | 'next'; variant?: 'hero' | 'plain' | 'boxed' | 'bordered' }>(), { variant: 'plain' })
const icon = computed(() => {
  if (props.variant === 'hero') return props.direction === 'prev' ? 'ion-back' : 'ion-forward'
  return props.direction === 'prev' ? 'arrow-back' : 'arrow-forward'
})
</script>

<template>
  <button type="button" class="slider-arrow" :class="[`slider-arrow--${variant}`, `slider-arrow--${direction}`]" :aria-label="direction === 'prev' ? 'Önceki' : 'Sonraki'">
    <BaseIcon :name="icon" :size="variant === 'hero' ? 34 : 20" color="#000" />
  </button>
</template>

<style scoped>
.slider-arrow {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: all 0.3s;
}

.slider-arrow--hero {
  top: 50%;
  width: 39px;
  height: 39px;
  background-color: #fff;
  border-radius: 4px;
  transform: translateY(-50%);
}

.slider-arrow--hero.slider-arrow--prev {
  left: 3%;
}

.slider-arrow--hero.slider-arrow--next {
  right: 3%;
}

.slider-arrow--hero:hover {
  background-color: #efefef;
}

.slider-arrow--plain,
.slider-arrow--boxed {
  top: 50%;
  width: 40px;
  height: 40px;
  transform: translateY(-100%);
}

.slider-arrow--plain:hover {
  background-color: #efefef;
}

.slider-arrow--boxed {
  background-color: #fff;
  border-radius: 4px;
}

/* Orijinal varsayılan: 2px siyah çerçeveli ok */
.slider-arrow--bordered {
  top: 50%;
  width: 40px;
  height: 40px;
  border: 2px solid #000;
  transform: translateY(-100%);
}

.slider-arrow--bordered:hover {
  background-color: #efefef;
}

.slider-arrow--bordered.slider-arrow--prev {
  left: 10px;
}

.slider-arrow--bordered.slider-arrow--next {
  right: 10px;
}

.slider-arrow--bordered.slider-arrow--prev :deep(.base-icon) {
  margin-left: 7px;
}

.slider-arrow--bordered.slider-arrow--next :deep(.base-icon) {
  margin-left: 2px;
}

.slider-arrow--plain.slider-arrow--prev,
.slider-arrow--boxed.slider-arrow--prev {
  left: 10px;
}

.slider-arrow--plain.slider-arrow--prev :deep(.base-icon),
.slider-arrow--boxed.slider-arrow--prev :deep(.base-icon) {
  margin-left: 7px;
}

.slider-arrow--plain.slider-arrow--next :deep(.base-icon),
.slider-arrow--boxed.slider-arrow--next :deep(.base-icon) {
  margin-left: 2px;
}

.slider-arrow--plain.slider-arrow--next,
.slider-arrow--boxed.slider-arrow--next {
  right: 10px;
}

/* Mobilde ileri okunun ikon boşluğu yok (orijinaldeki gibi) */
@media (max-width: 650px) {
  .slider-arrow--plain.slider-arrow--next :deep(.base-icon),
  .slider-arrow--boxed.slider-arrow--next :deep(.base-icon),
  .slider-arrow--bordered.slider-arrow--next :deep(.base-icon) {
    margin-left: 0;
  }
}
</style>
