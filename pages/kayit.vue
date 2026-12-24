<script setup lang="ts">
/** SAYFA: kayıt (CSR). */
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Kayıt Ol' })
</script>

<template>
  <section>
    <h1 class="page-title">Kayıt Ol</h1>
    <RegisterForm @success="navigateTo('/hesabim')" />
  </section>
</template>
