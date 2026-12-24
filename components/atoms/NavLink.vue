<script setup lang="ts">
/** ATOM: ana menü bağlantısı; üzerine gelince alt çizgi soldan sağa çizilir. */
defineProps<{ to: string }>()
</script>

<template>
  <NuxtLink :to="to" class="nav-link"><slot /></NuxtLink>
</template>

<style scoped>
.nav-link {
  position: relative;
  display: flex;
  align-items: center;
  padding: 2px 0;
  font-size: 18px;
  font-weight: 500;
  line-height: 27px;
  color: var(--color-nav);
  background: linear-gradient(0deg, var(--color-primary), var(--color-primary)) no-repeat 100% 100% / 0 1.5px;
  transition: background-size 0.25s;
  white-space: nowrap;
}

.nav-link:hover {
  color: var(--color-primary);
  background-size: 100% 1.5px;
  background-position-x: left;
}
</style>
