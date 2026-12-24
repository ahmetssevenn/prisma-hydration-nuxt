<script setup lang="ts">
/** SAYFA: giriş (CSR). */
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Üye Girişi' })
const { redirectTarget } = useAuth()
const target = redirectTarget()
</script>

<template>
  <section>
    <h1 class="sr-only">Üye Girişi</h1>
    <LoginForm @success="navigateTo(target)" />
  </section>
</template>
