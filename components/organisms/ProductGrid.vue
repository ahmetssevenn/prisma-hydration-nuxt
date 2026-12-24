<script setup lang="ts">
/** ORGANİZMA: ürün ızgarası; yüklenirken iskelet kartlar gösterir. */
import type { Product } from '~/types'

withDefaults(defineProps<{ products: Product[]; columns?: 1 | 2 | 3 | 4; loading?: boolean }>(), { columns: 4 })
</script>

<template>
  <div class="product-grid" :class="`product-grid--${columns}`" :aria-busy="loading">
    <template v-if="loading">
      <div v-for="n in 8" :key="n" class="product-grid__skeleton">
        <BaseSkeleton height="220px" />
        <BaseSkeleton width="40%" />
        <BaseSkeleton width="90%" />
        <BaseSkeleton width="30%" />
      </div>
    </template>
    <template v-else>
      <ProductCard v-for="product in products" :key="product.id" :product="product" variant="grid" />
    </template>
  </div>
</template>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

@media (min-width: 640px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .product-grid--4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.product-grid__skeleton {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

@media (max-width: 639px) {
  .product-grid--1 {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
