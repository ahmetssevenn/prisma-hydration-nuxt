<script setup lang="ts">
/** ORGANİZMA: ana sayfanın tam genişlik slider'ı. */
import type { Banner } from '~/types'

const props = defineProps<{ banners: Banner[] }>()
const isMobile = useMediaQuery(HERO_MOBILE)
const { slides, activeDot, dotCount, isVisible, trackStyle, slideStyle, next, prev, goToDot, pause, resume, swipe, onTransitionEnd } = useCarousel({
  items: () => props.banners,
  autoplay: 10000,
})
</script>

<template>
  <section class="hero-slider" aria-roledescription="carousel" aria-label="Öne çıkanlar" @mouseenter="pause" @mouseleave="resume" @focusin="pause" @focusout="resume">
    <div class="hero-slider__viewport" v-on="swipe">
      <div class="hero-slider__track" :style="trackStyle" @transitionend="onTransitionEnd">
        <div v-for="(slide, i) in slides" :key="slide.key" class="hero-slider__slide" :style="slideStyle" :inert="!isVisible(i)">
          <HeroSlide :banner="slide.item" :eager="slide.index === 0 && !slide.clone" />
        </div>
      </div>
    </div>
    <SliderArrow variant="hero" direction="prev" class="hero-slider__arrow" @click="prev" />
    <SliderArrow variant="hero" direction="next" class="hero-slider__arrow" @click="next" />
    <div class="hero-slider__dots">
      <SliderDot v-for="n in dotCount" :key="n" :variant="isMobile ? 'muted' : 'light'" :active="n - 1 === activeDot" :label="`${n}. slayt`" @click="goToDot(n - 1)" />
    </div>
  </section>
</template>

<style scoped>
.hero-slider {
  position: relative;
}

.hero-slider__viewport {
  /* Orijinaldeki gibi 10 satır x 4vw'lik grid (tarayıcı yuvarlamasıyla birebir aynı yükseklik) */
  display: grid;
  grid-template-rows: repeat(10, 4vw);
  overflow: hidden;
}

.hero-slider__track {
  display: flex;
  grid-row: 1 / 11;
  height: 100%;
  min-width: 0;
}

.hero-slider__slide {
  position: relative;
  height: 100%;
}

.hero-slider__dots {
  position: absolute;
  bottom: 15px;
  left: 0;
  right: 0;
  z-index: 3;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

/* 651–699px: mobil slider, satırlar temanın varsayılanı 4.5vw */
@media (max-width: 699px) {
  .hero-slider__viewport {
    grid-template-rows: repeat(10, 4.5vw);
  }

  .hero-slider__arrow {
    display: none;
  }

  .hero-slider__dots {
    bottom: 10px;
    align-items: flex-start;
    height: 24px;
    padding-top: 9px;
  }

  .hero-slider__dots :deep(.slider-dot) {
    margin: 0 8px;
  }
}

@media (max-width: 650px) {
  .hero-slider__viewport {
    /* Mobil: 10 satır x 11vw */
    grid-template-rows: repeat(10, 11vw);
  }
}
</style>
