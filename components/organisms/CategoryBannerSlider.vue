<script setup lang="ts">
/** ORGANİZMA: kare bannerlar; geniş ekranda üçü yan yana, dar ekranda kayar. */
import type { Banner } from '~/types'

const props = defineProps<{ banners: Banner[] }>()
const isMobile = useMediaQuery(MOBILE)
const isBelowLg = useMediaQuery(BELOW_LG)
const perView = computed(() => (isMobile.value ? 1 : isBelowLg.value ? 2 : 3))
const viewport = ref<HTMLElement | null>(null)

const { slides, isVisible, dotCount, activeDot, enabled, trackStyle, slideStyle, goToDot, swipe, pause, resume, onTransitionEnd } = useCarousel({
  items: () => props.banners,
  perView,
  scroll: perView,
  viewport,
  autoplay: 5000,
})
</script>

<template>
  <section class="banner-slider" @mouseenter="pause" @mouseleave="resume" @focusin="pause" @focusout="resume">
    <div class="container banner-slider__inner">
      <div ref="viewport" class="banner-slider__viewport" v-on="swipe">
        <div class="banner-slider__track" :style="trackStyle" @transitionend="onTransitionEnd">
          <div v-for="(slide, i) in slides" :key="slide.key" class="banner-slider__slide" :style="slideStyle" :inert="!isVisible(i)">
            <CategoryBanner :banner="slide.item" />
          </div>
        </div>
      </div>
      <div v-if="enabled" class="banner-slider__dots">
        <SliderDot v-for="n in dotCount" :key="n" :variant="isMobile ? 'muted' : 'dark'" :active="n - 1 === activeDot" :label="`${n}. sayfa`" @click="goToDot(n - 1)" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.banner-slider {
  background-color: #fff;
}

.banner-slider__viewport {
  overflow: hidden;
}

.banner-slider__track {
  display: flex;
  align-items: flex-start;
}

.banner-slider__slide {
  padding: 0 5px;
}

.banner-slider__inner {
  position: relative;
}

/* slick noktaları: görsellerin altında, bölümün altından 30px yukarıda */
.banner-slider__dots {
  position: absolute;
  bottom: 30px;
  left: 0;
  right: 0;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 29px;
}

@media (max-width: 650px) {
  .banner-slider__slide {
    padding: 0;
  }

  /* Mobil (swiper): noktalar görselin üst kenarına biner */
  .banner-slider__dots {
    top: 0;
    bottom: auto;
    align-items: flex-start;
    height: 30px;
    padding-top: 9px;
  }

  .banner-slider__dots :deep(.slider-dot) {
    margin: 0 8px;
  }
}
</style>
