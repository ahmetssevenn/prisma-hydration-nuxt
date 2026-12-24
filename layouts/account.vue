<script setup lang="ts">
/** ŞABLON: solda hesap menüsü, sağda içerik. */
</script>

<template>
  <div class="account-layout">
    <SiteHeader />
    <main class="container account-layout__grid">
      <AccountNav />
      <div class="account-layout__content"><slot /></div>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.account-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.account-layout__grid {
  display: grid;
  flex: 1;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 32px;
  align-items: start;
  padding: 32px 16px 64px;
}

@media (max-width: 900px) {
  .account-layout__grid {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
  }
}
</style>
