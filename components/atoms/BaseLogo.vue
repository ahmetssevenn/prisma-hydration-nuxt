<script setup lang="ts">
/** ATOM: mağaza logosu; ana sayfaya bağlantıdır. */
withDefaults(defineProps<{ tone?: 'dark' | 'light'; width?: number }>(), { tone: 'dark', width: 110 })
</script>

<template>
  <NuxtLink to="/" class="base-logo" aria-label="PRISMA ana sayfa">
    <img :src="`/images/logo-${tone}.svg`" alt="" :width="width" :height="Math.round((width * 126) / 220)" />
  </NuxtLink>
</template>

<style scoped>
.base-logo {
  display: block;
  flex-shrink: 0;
}
</style>
