<script setup lang="ts">
/** ŞABLON: header + içerik + footer. */
</script>

<template>
  <div class="layout">
    <SiteHeader />
    <main class="layout__content"><slot /></main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.layout__content {
  flex: 1;
}
</style>
