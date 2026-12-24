<script setup lang="ts">
/** ŞABLON: giriş, kayıt ve şifre sıfırlama için sade, ortalanmış düzen. */
</script>

<template>
  <div class="auth-layout">
    <BaseLogo :width="140" />
    <main class="auth-layout__box"><slot /></main>
    <BaseLink to="/" class="auth-layout__back">Alışverişe dön</BaseLink>
  </div>
</template>

<style scoped>
.auth-layout {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  min-height: 100vh;
  padding: 48px 16px;
  background-color: var(--color-soft-bg);
}

.auth-layout__box {
  width: 100%;
  max-width: 480px;
  padding: 32px;
  background-color: #fff;
}

.auth-layout__back {
  font-size: 14px;
  text-decoration: underline;
}

@media (max-width: 480px) {
  .auth-layout__box {
    padding: 20px;
  }
}
</style>
