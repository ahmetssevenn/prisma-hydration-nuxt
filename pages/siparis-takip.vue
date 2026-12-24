<script setup lang="ts">
/** SAYFA: "Siparişim Nerede" (CSR). Kullanıcı yalnızca kendi siparişlerini sorgulayabilir. */
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Siparişim Nerede' })
const { items: orders, status, error, refresh } = useUserCollection('orders')
const code = ref('')
const message = ref('')

function track() {
  const order = orders.value.find((o) => o.id === code.value.trim().toUpperCase())
  if (order) return navigateTo(`/hesabim/siparisler/${order.id}`)
  message.value = 'Bu numarayla hesabınıza ait bir sipariş bulunamadı.'
}
</script>

<template>
  <section class="container tracking">
    <h1 class="page-title">Siparişim Nerede</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success'" />
    <form v-else class="stack-form" novalidate @submit.prevent="track">
      <FormField v-model="code" label="Sipariş numarası" placeholder="PR-…" :error="message" />
      <BaseButton type="submit" variant="black" size="lg" :disabled="!code.trim()">Sorgula</BaseButton>
    </form>
  </section>
</template>

<style scoped>
.tracking {
  max-width: 520px;
  padding: 48px 16px;
}
</style>
