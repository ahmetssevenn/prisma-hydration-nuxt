<script setup lang="ts">
/** MOLEKÜL: ana slider'daki tek slayt. Atomlar: BaseLink, BaseImage, BaseButton. */
import type { Banner } from '~/types'

defineProps<{ banner: Banner; eager?: boolean }>()
</script>

<template>
  <div class="hero-slide">
    <BaseLink :to="banner.href" class="hero-slide__media" draggable="false" tabindex="-1" aria-hidden="true">
      <BaseImage :src="banner.image" :mobile-src="banner.mobileImage" :alt="banner.alt" fill :eager="eager" />
    </BaseLink>
    <div v-if="banner.buttonLabel" class="hero-slide__content">
      <BaseButton :to="banner.href" size="hero" class="hero-slide__button" :aria-label="`${banner.buttonLabel}: ${banner.alt}`">{{ banner.buttonLabel }}</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.hero-slide {
  position: relative;
  width: 100%;
  height: 100%;
}

.hero-slide__media {
  position: absolute;
  inset: 0;
  display: block;
}

.hero-slide__shade {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: rgba(0, 0, 0, 0.25);
}

/* Buton: yatayda ortalı, alttan %10 yukarıda */
.hero-slide__content {
  position: absolute;
  bottom: 10%;
  left: 50%;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 90%;
  transform: translateX(-50%);
  text-align: center;
}

.hero-slide__button {
  margin-top: 20px;
}

/* Mobil: buton üst boşluğu 10px */
@media (max-width: 650px) {
  .hero-slide__button {
    margin-top: 10px;
  }
}
</style>
