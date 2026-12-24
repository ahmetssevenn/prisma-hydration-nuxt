<script setup lang="ts">
/** ORGANİZMA: otomatik kayan ürün şeridi. */
import type { Product } from '~/types'

const props = withDefaults(
  defineProps<{
    products: Product[]
    title?: string
    background?: string
    arrowVariant?: 'plain' | 'boxed' | 'bordered'
    nameSize?: 'small' | 'large'
    /** Mobilde üst ve alt boşluk (px) */
    mobilePadding?: number
  }>(),
  { title: '', background: '#ffffff', arrowVariant: 'plain', nameSize: 'small', mobilePadding: 32 },
)

const isMobile = useMediaQuery(MOBILE)
const isBelowLg = useMediaQuery(BELOW_LG)
const perView = computed(() => (isMobile.value ? 2 : isBelowLg.value ? 3 : 6))
const viewport = ref<HTMLElement | null>(null)

const { slides, isVisible, trackStyle, slideStyle, next, prev, pause, resume, swipe, onTransitionEnd, enabled } = useCarousel({
  items: () => props.products,
  perView,
  viewport,
  autoplay: 4000,
})
</script>

<template>
  <section class="product-slider" :class="`product-slider--names-${nameSize}`" :style="{ backgroundColor: background, '--mobile-padding': `${mobilePadding}px` }">
    <div class="container product-slider__inner" @mouseenter="pause" @mouseleave="resume" @focusin="pause" @focusout="resume">
      <h2 v-if="title" class="product-slider__title">{{ title }}</h2>
      <div class="product-slider__frame">
        <div ref="viewport" class="product-slider__viewport" v-on="swipe">
          <div class="product-slider__track" :style="trackStyle" @transitionend="onTransitionEnd">
            <div v-for="(slide, i) in slides" :key="slide.key" class="product-slider__slide" :style="slideStyle" :inert="!isVisible(i)">
              <ProductCard :product="slide.item" />
            </div>
          </div>
        </div>
        <template v-if="enabled">
          <SliderArrow :variant="arrowVariant" direction="prev" class="product-slider__arrow" @click="prev" />
          <SliderArrow :variant="arrowVariant" direction="next" class="product-slider__arrow" @click="next" />
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.product-slider__inner {
  position: relative;
  padding-top: 32px;
  padding-bottom: 32px;
}

.product-slider__title-wrap {
  position: relative;
}

.product-slider__title {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 20px;
  padding: 0 10px;
  font-size: 2.2rem;
  font-weight: 900;
  line-height: 1.5;
  color: #000;
}

/* Büyük ürün adı (orijinal varsayılan .product-name: 14px/400). Kalınlık her genişlikte 400;
   mobilde boyut kart kuralından (13px) gelir */
.product-slider--names-large :deep(.product-card__name) {
  font-weight: 400;
}

@media (min-width: 651px) {
  .product-slider--names-large :deep(.product-card__name) {
    font-size: 14px;
    line-height: 21px;
  }
}

.product-slider__frame {
  position: relative;
}

.product-slider__viewport {
  overflow: hidden;
}

.product-slider__track {
  display: flex;
}

.product-slider__slide {
  padding: 12px;
}

/* Oklar: normalde gizli, slider'ın üzerine gelince yukarı kayarak belirir */
.product-slider__arrow {
  margin-top: 20px;
  visibility: hidden;
  opacity: 0;
}

.product-slider__inner:hover .product-slider__arrow {
  margin-top: 0;
  visibility: visible;
  opacity: 1;
}

@media (max-width: 650px) {
  .product-slider__title {
    font-size: 1.5rem;
    line-height: 30px;
  }

  .product-slider__inner {
    padding-top: var(--mobile-padding);
    padding-bottom: var(--mobile-padding);
  }

  .product-slider__arrow {
    width: 35px !important;
    height: 35px !important;
    margin-top: 0;
    visibility: visible;
    opacity: 1;
  }
}
</style>
