<script setup lang="ts">
/** ATOM: tek bir fiyat ("249 ₺"). `strike` eski fiyatı üstü çizili gösterir. */
defineProps<{ value: number; strike?: boolean }>()
</script>

<template>
  <s v-if="strike" class="price-text price-text--strike">{{ formatPrice(value) }}</s>
  <span v-else class="price-text">{{ formatPrice(value) }}</span>
</template>

<style scoped>
.price-text {
  white-space: nowrap;
}

.price-text--strike {
  text-decoration: line-through;
  color: var(--color-line-through);
  font-weight: 400;
}
</style>
