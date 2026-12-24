<script setup lang="ts">
/** ATOM: ortalanmış büyük bölüm başlığı (ana sayfadaki "H Y D R A T I O N"). */
defineProps<{ text: string; label?: string }>()
</script>

<template>
  <h1 class="section-title" :aria-label="label">{{ text }}</h1>
</template>

<style scoped>
.section-title {
  font-size: 40px;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  color: var(--color-heading);
}

@media (max-width: 650px) {
  .section-title {
    font-size: 30px;
  }
}
</style>
