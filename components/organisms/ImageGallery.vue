<script setup lang="ts">
/** ORGANİZMA: dört görselli mozaik (CSS Grid). */
import type { Banner } from '~/types'

defineProps<{ items: Banner[] }>()
</script>

<template>
  <section class="container image-gallery">
    <div class="image-gallery__grid">
      <div v-for="(item, i) in items.slice(0, 4)" :key="item.id" :class="`image-gallery__item--${i + 1}`"><GalleryItem :item="item" /></div>
    </div>
  </section>
</template>

<style scoped>
.image-gallery {
  padding: 16px;
}

.image-gallery__grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(8, 5vw);
  grid-gap: 1.5rem;
}

.image-gallery__grid > div {
  position: relative;
  height: 100%;
}

.image-gallery__item--1 {
  grid-column: 1 / 5;
  grid-row: 1 / 5;
}

.image-gallery__item--2 {
  grid-column: 5 / 9;
  grid-row: 1 / 9;
}

.image-gallery__item--3 {
  grid-column: 1 / 3;
  grid-row: 5 / 9;
}

.image-gallery__item--4 {
  grid-column: 3 / 5;
  grid-row: 5 / 9;
}

@media (max-width: 650px) {
  .image-gallery__grid {
    grid-template-rows: repeat(8, 13vw);
    grid-gap: 0.5rem;
  }

  .image-gallery__item--2 {
    grid-column: 5 / 9;
    grid-row: 1 / 5;
  }

  .image-gallery__item--3 {
    grid-column: 1 / 5;
    grid-row: 5 / 9;
  }

  .image-gallery__item--4 {
    grid-column: 5 / 9;
    grid-row: 5 / 9;
  }
}
</style>
