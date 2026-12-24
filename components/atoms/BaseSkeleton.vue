<script setup lang="ts">
/** ATOM: içerik gelene kadar yerini tutan gri kutu. */
withDefaults(defineProps<{ height?: string; width?: string }>(), { height: '16px', width: '100%' })
</script>

<template>
  <span class="base-skeleton" aria-hidden="true" :style="{ height, width }" />
</template>

<style scoped>
.base-skeleton {
  display: block;
  background: linear-gradient(90deg, #eee 25%, #f7f7f7 50%, #eee 75%) 0 0 / 200% 100%;
  animation: shimmer 1.4s linear infinite;
}

@keyframes shimmer {
  to {
    background-position: -200% 0;
  }
}
</style>
