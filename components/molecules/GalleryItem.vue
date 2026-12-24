<script setup lang="ts">
/** MOLEKÜL: mozaik galerideki bağlantılı görsel. Atomlar: BaseLink, BaseImage, BaseButton. */
import type { Banner } from '~/types'

defineProps<{ item: Banner }>()
</script>

<template>
  <div class="gallery-item">
    <BaseLink :to="item.href" class="gallery-item__media"><BaseImage :src="item.image" :alt="item.alt" fill zoom /></BaseLink>
    <BaseButton v-if="item.buttonLabel" :to="item.href" size="sm" class="gallery-item__button" :aria-label="`${item.buttonLabel}: ${item.alt}`">{{ item.buttonLabel }}</BaseButton>
  </div>
</template>

<style scoped>
.gallery-item {
  position: relative;
  width: 100%;
  height: 100%;
}

.gallery-item__media {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.gallery-item__button {
  position: absolute;
  bottom: 14%;
  left: 50%;
  z-index: 1;
  text-transform: none;
  transform: translateX(-50%);
}

.gallery-item :deep(.is-zoomable) {
  transition: all 0.3s;
}

.gallery-item:hover :deep(.is-zoomable) {
  transform: scale(1.1);
}
</style>
