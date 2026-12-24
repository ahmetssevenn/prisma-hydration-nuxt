<script setup lang="ts">
/** SAYFA: sipariş onayı (CSR). */
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Siparişiniz Alındı' })
const id = useRoute('siparis-onayi-id').params.id
const { items: orders, status, error, refresh } = useUserCollection('orders')
const order = computed(() => orders.value.find((o) => o.id === id))
</script>

<template>
  <section class="container confirmation">
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success'" />
    <EmptyState v-else-if="!order" title="Sipariş bulunamadı" action-label="SİPARİŞLERİM" action-to="/hesabim/siparisler" />
    <template v-else>
      <span class="confirmation__icon"><BaseIcon name="check" :size="40" color="#fff" /></span>
      <h1>Siparişiniz alındı</h1>
      <p>Sipariş numaranız: <strong>{{ order.id }}</strong></p>
      <OrderSummary :totals="order.totals" class="confirmation__summary" />
      <div class="button-row">
        <BaseButton :to="`/hesabim/siparisler/${order.id}`" variant="outline">Siparişi görüntüle</BaseButton>
        <BaseButton to="/tum-urunler" variant="black">Alışverişe devam et</BaseButton>
      </div>
    </template>
  </section>
</template>

<style scoped>
.confirmation {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 48px 16px;
  text-align: center;
}

.confirmation__icon {
  display: flex;
  padding: 16px;
  background-color: #1f7a3d;
  border-radius: 50%;
}

.confirmation h1 {
  font-size: 28px;
  font-weight: 700;
}

.confirmation__summary {
  width: 100%;
  max-width: 440px;
  text-align: left;
}
</style>
