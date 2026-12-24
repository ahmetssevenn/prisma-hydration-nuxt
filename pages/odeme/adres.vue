<script setup lang="ts">
/** SAYFA: ödeme 1. adım, teslimat adresi. */
const ui = useUiStore()
const checkout = useCheckoutStore()
const { items: addresses, status, error, refresh } = useUserCollection('addresses')

const selectedId = ref(checkout.address?.id ?? '')
watch(addresses, (list) => {
  if (!list.some((a) => a.id === selectedId.value)) selectedId.value = list[0]?.id ?? ''
}, { immediate: true })

function next() {
  checkout.address = addresses.value.find((a) => a.id === selectedId.value) ?? null
  return navigateTo('/odeme/kargo')
}
</script>

<template>
  <section>
    <h1 class="page-title">Teslimat adresi</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success' && !addresses.length" />
    <template v-else>
      <p v-if="!addresses.length">Kayıtlı adresiniz yok. Devam etmek için bir adres ekleyin.</p>
      <div class="option-list">
        <BaseRadio v-for="address in addresses" :key="address.id" v-model="selectedId" name="address" :value="address.id"><AddressCard :address="address" /></BaseRadio>
      </div>
      <div class="button-row">
        <BaseButton variant="outline" @click="ui.openAddress()">Yeni adres ekle</BaseButton>
        <BaseButton variant="black" :disabled="!selectedId" @click="next">Kargoya devam et</BaseButton>
      </div>
    </template>
  </section>
</template>
