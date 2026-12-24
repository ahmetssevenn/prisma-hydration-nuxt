<script setup lang="ts">
/** ORGANİZMA: hızlı ürün önizleme penceresi. */
import type { Product } from '~/types'

defineProps<{ product: Product }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <DialogShell title="Hızlı Önizleme" :width="880" @close="$emit('close')">
    <div class="quick-view">
      <ProductGallery :images="product.images" />
      <ProductInfo :product="product" compact />
    </div>
  </DialogShell>
</template>

<style scoped>
.quick-view {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

@media (max-width: 767px) {
  .quick-view {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
