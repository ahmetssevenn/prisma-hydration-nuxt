<script setup lang="ts">
/** ORGANİZMA: ürün görselleri; büyük görsel, noktalar ve küçük resimler. */
import type { ProductImage } from '~/types'

const props = defineProps<{ images: ProductImage[] }>()
const active = ref(0)
const isMobile = useMediaQuery(MOBILE)
watch(() => props.images, () => (active.value = 0))

function step(delta: number) {
  active.value = (active.value + delta + props.images.length) % props.images.length
}

let startX = 0
function onTouchEnd(event: TouchEvent) {
  const delta = (event.changedTouches[0]?.clientX ?? startX) - startX
  if (Math.abs(delta) > 40) step(delta < 0 ? 1 : -1)
}
</script>

<template>
  <div class="gallery">
    <div class="gallery__main" @touchstart.passive="startX = $event.touches[0]?.clientX ?? 0" @touchend="onTouchEnd">
      <div class="gallery__track" :style="{ transform: `translate3d(-${active * 100}%, 0, 0)` }">
        <div v-for="(image, i) in images" :key="image.src" class="gallery__slide" :aria-hidden="i !== active">
          <BaseImage :src="image.src" :alt="image.alt" fit="contain" fill :eager="i === 0" />
        </div>
      </div>
      <SliderArrow direction="prev" @click="step(-1)" />
      <SliderArrow direction="next" @click="step(1)" />
      <div class="gallery__dots">
        <SliderDot v-for="(image, i) in images" :key="image.src" :variant="isMobile ? 'muted' : 'dark'" :active="i === active" :label="`${i + 1}. görsel`" @click="active = i" />
      </div>
    </div>
    <div class="gallery__thumbs">
      <button v-for="(image, i) in images" :key="image.src" type="button" :class="{ 'is-active': i === active }" :aria-label="`${i + 1}. görseli göster`" @click="active = i">
        <BaseImage :src="image.src" alt="" ratio="1:1" fit="contain" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.gallery__main {
  position: relative;
  overflow: hidden;
}

.gallery__track {
  display: flex;
  transition: transform 0.5s ease;
}

.gallery__slide {
  position: relative;
  flex: 0 0 100%;
  padding-top: calc(75% - 15px);
}

.gallery__dots {
  position: absolute;
  right: 0;
  bottom: 4px;
  left: 0;
  display: flex;
  justify-content: center;
}

.gallery__thumbs {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 16px;
}

.gallery__thumbs button {
  width: 126px;
  border: 1px solid transparent;
}

.gallery__thumbs .is-active {
  border-color: #000;
}

@media (max-width: 650px) {
  .gallery__thumbs {
    display: none;
  }
}
</style>
