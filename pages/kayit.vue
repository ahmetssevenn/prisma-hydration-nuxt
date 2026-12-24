<script setup lang="ts">
/** SAYFA: kayıt (CSR). */
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Üye Ol' })
</script>

<template>
  <section>
    <h1 class="sr-only">Üye Ol</h1>
    <RegisterForm @success="navigateTo('/hesabim')" />
  </section>
</template>
