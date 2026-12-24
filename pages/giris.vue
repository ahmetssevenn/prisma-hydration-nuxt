<script setup lang="ts">
/** SAYFA: giriş (CSR). */
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Giriş Yap' })
const { redirectTarget } = useAuth()
const target = redirectTarget()
</script>

<template>
  <section>
    <h1 class="page-title">Giriş Yap</h1>
    <LoginForm @success="navigateTo(target)" />
  </section>
</template>
