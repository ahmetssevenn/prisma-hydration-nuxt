<script setup lang="ts">
/** ATOM: yükleniyor göstergesi. */
withDefaults(defineProps<{ size?: number; label?: string }>(), { size: 32, label: 'Yükleniyor' })
</script>

<template>
  <span class="base-spinner" role="status" :aria-label="label" :style="{ width: `${size}px`, height: `${size}px` }" />
</template>

<style scoped>
.base-spinner {
  display: block;
  margin: 48px auto;
  border: 3px solid #e4e4e7;
  border-top-color: #000;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
