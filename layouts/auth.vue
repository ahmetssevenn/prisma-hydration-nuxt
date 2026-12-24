<script setup lang="ts">
/** ŞABLON: giriş, kayıt ve şifre sıfırlama. Header ile footer arasında sekmeli dar form sütunu. */
import { AUTH_TABS } from '~/utils/siteContent'

const route = useRoute()
</script>

<template>
  <div class="auth-layout">
    <SiteHeader />
    <main class="auth-layout__box">
      <AuthTabs :tabs="AUTH_TABS" :current="route.path" />
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.auth-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.auth-layout__box {
  flex: 1;
  width: 100%;
  max-width: 392px;
  margin: 0 auto;
  padding: 80px 16px 48px;
}

@media (max-width: 650px) {
  .auth-layout__box {
    padding-top: 40px;
  }
}
</style>
