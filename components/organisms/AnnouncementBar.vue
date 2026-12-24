<script setup lang="ts">
/** ORGANİZMA: header'ın üstünde kayan duyuru şeridi. */
import { ANNOUNCEMENTS } from '~/utils/siteContent'

const { slides, isVisible, trackStyle, slideStyle, onTransitionEnd, pause, resume } = useCarousel({ items: ANNOUNCEMENTS, autoplay: 4000, speed: 300 })
</script>

<template>
  <div class="announcement-bar" @mouseenter="pause" @mouseleave="resume" @focusin="pause" @focusout="resume">
    <div class="announcement-bar__track" :style="trackStyle" @transitionend="onTransitionEnd">
      <div v-for="(slide, i) in slides" :key="slide.key" class="announcement-bar__slide" :style="slideStyle" :inert="!isVisible(i)">
        <BaseLink :to="slide.item.href" class="announcement-bar__link"><span class="announcement-bar__text">{{ slide.item.text }}</span></BaseLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.announcement-bar {
  overflow: hidden;
  background-color: var(--color-soft-bg);
}

/* Tüm slaytlar en uzun duyurunun boyuna uzar (mobilde uzun duyuru 2 satıra iner) */
.announcement-bar__track {
  display: flex;
}

.announcement-bar__slide {
  display: flex;
}

.announcement-bar__link {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  min-height: var(--announcement-height);
  padding: 10px 0;
  background-color: var(--color-soft-bg);
}

.announcement-bar__text {
  width: 75%;
  margin: 0 auto;
  font-size: 13px;
  font-weight: 500;
  line-height: 19.5px;
  letter-spacing: 0.04em;
  text-align: center;
}

@media (max-width: 650px) {
  /* Mobilde en az yükseklik yok: tek satırda 35px, iki satırda 50px (orijinaldeki gibi) */
  .announcement-bar__link {
    min-height: 0;
  }

  .announcement-bar__text {
    font-size: 10px;
    line-height: 15px;
  }
}
</style>
