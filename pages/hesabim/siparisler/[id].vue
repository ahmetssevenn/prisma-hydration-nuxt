<script setup lang="ts">
/** SAYFA: sipariş detayı. */
import { ORDER_STATUS } from '~/utils/siteContent'

const id = useRoute('hesabim-siparisler-id').params.id
useHead({ title: `Sipariş ${id}` })
const { items: orders, status, error, refresh } = useUserCollection('orders')
const order = computed(() => orders.value.find((o) => o.id === id))
</script>

<template>
  <section>
    <Breadcrumbs :items="[{ label: 'Siparişlerim', href: '/hesabim/siparisler' }, { label: id }]" />
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success'" />
    <EmptyState v-else-if="!order" title="Sipariş bulunamadı" action-label="SİPARİŞLERİM" action-to="/hesabim/siparisler" />
    <template v-else>
      <div class="order__head">
        <h1 class="page-title">Sipariş detayı</h1>
        <BaseTag :tone="ORDER_STATUS[order.status].tone">{{ ORDER_STATUS[order.status].label }}</BaseTag>
        <span>{{ formatDate(order.createdAt) }}</span>
      </div>
      <div class="split">
        <ul>
          <li v-for="item in order.items" :key="`${item.productId}-${item.variantLabel}`" class="order__item">
            <div class="order__image"><BaseImage :src="item.image" :alt="item.name" ratio="1:1" /></div>
            <div><BaseLink :to="`/urun/${item.slug}`">{{ item.name }}</BaseLink><small>{{ item.variantLabel }} · {{ item.quantity }} adet</small></div>
            <PriceText :value="item.unitPrice * item.quantity" />
          </li>
        </ul>
        <OrderSummary :totals="order.totals">
          <p class="order__note">{{ order.shippingMethod }}, •••• {{ order.cardLast4 }} ile ödendi</p>
          <AddressCard :address="order.address" />
        </OrderSummary>
      </div>
    </template>
  </section>
</template>

<style scoped>
.order__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px 16px;
  margin-top: 16px;
  font-size: 14px;
}

.order__item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  font-size: 14px;
  border-bottom: 1px solid #e5e5e5;
}

.order__item > div:nth-child(2) {
  flex: 1;
}

.order__item small {
  display: block;
  color: #6b6b6b;
}

.order__image {
  width: 72px;
}

.order__note {
  margin-bottom: 12px;
  font-size: 13px;
}
</style>
