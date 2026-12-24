<script setup lang="ts">
/** MOLEKÜL: mozaik galerideki bağlantılı görsel. Atomlar: BaseLink, BaseImage. */
import type { Banner } from '~/types'

defineProps<{ item: Banner }>()
</script>

<template>
  <BaseLink :to="item.href" class="gallery-item">
    <BaseImage :src="item.image" :alt="item.alt" fill zoom />
  </BaseLink>
</template>

<style scoped>
.gallery-item {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.gallery-item :deep(.is-zoomable) {
  transition: all 0.3s;
}

.gallery-item:hover :deep(.is-zoomable) {
  transform: scale(1.1);
}
</style>
