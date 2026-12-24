<script setup lang="ts">
/** SAYFA: ödeme 2. adım, kargo seçimi. */
const catalog = useCatalogStore()
const checkout = useCheckoutStore()
const { data: methods, error, refresh } = useAsyncData('shipping-methods', () => catalog.loadShippingMethods())

const selectedId = ref(checkout.shipping?.id ?? '')
watch([methods, selectedId], () => {
  if (!methods.value) return
  selectedId.value ||= methods.value[0]?.id ?? ''
  // Özetteki toplam seçimle birlikte güncellensin
  checkout.shipping = methods.value.find((m) => m.id === selectedId.value) ?? null
}, { immediate: true })
</script>

<template>
  <section>
    <h1 class="page-title">Kargo seçeneği</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="!methods" />
    <template v-else>
      <div class="option-list">
        <BaseRadio v-for="method in methods" :key="method.id" v-model="selectedId" name="shipping" :value="method.id">
          <span class="shipping"><strong>{{ method.name }}</strong><b>{{ method.price ? formatPrice(method.price) : 'Ücretsiz' }}</b><small>{{ method.description }}</small></span>
        </BaseRadio>
      </div>
      <div class="button-row">
        <BaseButton to="/odeme/adres" variant="outline">Geri</BaseButton>
        <BaseButton to="/odeme/kart" variant="black">Ödemeye devam et</BaseButton>
      </div>
    </template>
  </section>
</template>

<style scoped>
.shipping {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px 16px;
  font-size: 14px;
}

.shipping small {
  color: #6b6b6b;
}
</style>
