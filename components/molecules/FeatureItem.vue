<script setup lang="ts">
/** MOLEKÜL: ikon ve kısa açıklama ("Tüm Ürünlerde Ücretsiz Kargo"). */
withDefaults(defineProps<{ icon: string; text: string; layout?: 'column' | 'row' }>(), { layout: 'column' })
</script>

<template>
  <div class="feature-item" :class="`feature-item--${layout}`">
    <img class="feature-item__icon" :src="icon" alt="" width="35" height="35" loading="lazy" />
    <span class="feature-item__text">{{ text }}</span>
  </div>
</template>

<style scoped>
.feature-item {
  display: flex;
  align-items: center;
}

.feature-item--column {
  flex-direction: column;
  gap: 15px;
  text-align: center;
}

.feature-item--row {
  gap: 15px;
}

.feature-item__icon {
  width: 35px;
  height: 35px;
}

.feature-item__text {
  font-size: 15px;
  line-height: 22.5px;
}

.feature-item--row .feature-item__text {
  font-size: 13px;
  line-height: 19.5px;
}

@media (max-width: 650px) {
  .feature-item--column .feature-item__text {
    font-size: 12px;
    line-height: 18px;
  }
}
</style>
