<script setup lang="ts">
/** SAYFA: sipariş listesi. */
import { ORDER_STATUS } from '~/utils/siteContent'

useHead({ title: 'Siparişlerim' })
const { items, status, error, refresh } = useUserCollection('orders')
const orders = computed(() => [...items.value].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
</script>

<template>
  <section>
    <h1 class="page-title">Siparişlerim</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success'" />
    <EmptyState v-else-if="!orders.length" icon="bag" title="Henüz siparişiniz yok" action-label="ALIŞVERİŞE BAŞLA" />
    <ul v-else class="orders">
      <li v-for="order in orders" :key="order.id">
        <BaseLink :to="`/hesabim/siparisler/${order.id}`">
          <span><strong>{{ order.id }}</strong><small>{{ formatDate(order.createdAt) }} · {{ order.items.length }} çeşit ürün</small></span>
          <BaseTag :tone="ORDER_STATUS[order.status].tone">{{ ORDER_STATUS[order.status].label }}</BaseTag>
          <PriceText :value="order.totals.total" />
        </BaseLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.orders {
  display: grid;
  gap: 12px;
}

.orders a {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 24px;
  padding: 16px;
  border: 1px solid #e5e5e5;
}

.orders a:hover {
  border-color: #000;
}

.orders a > span:first-child {
  flex: 1 1 200px;
}

.orders small {
  display: block;
  color: #6b6b6b;
}
</style>
