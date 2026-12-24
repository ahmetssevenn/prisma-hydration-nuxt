<script setup lang="ts">
/** ORGANİZMA: tutar özeti (sepet, ödeme ve sipariş detayı). */
import type { OrderTotals } from '~/types'

defineProps<{ totals: OrderTotals; title?: string; couponCode?: string }>()
</script>

<template>
  <aside class="summary">
    <h2>{{ title ?? 'Sipariş Özeti' }}</h2>
    <dl>
      <div><dt>Ara toplam</dt><dd><PriceText :value="totals.subtotal" /></dd></div>
      <div v-if="totals.discount"><dt>Kupon{{ couponCode ? ` (${couponCode})` : '' }}</dt><dd>-<PriceText :value="totals.discount" /></dd></div>
      <div><dt>Kargo</dt><dd><PriceText v-if="totals.shipping" :value="totals.shipping" /><template v-else>Ücretsiz</template></dd></div>
      <div class="summary__total"><dt>Toplam</dt><dd><PriceText :value="totals.total" /></dd></div>
    </dl>
    <slot />
  </aside>
</template>

<style scoped>
.summary {
  padding: 24px;
  background-color: #f7f7f7;
}

.summary h2 {
  font-size: 18px;
  font-weight: 700;
}

.summary dl {
  margin: 16px 0;
  font-size: 14px;
}

.summary dl > div {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
}

.summary dd {
  margin: 0;
}

.summary .summary__total {
  margin-top: 8px;
  padding-top: 12px;
  font-size: 16px;
  font-weight: 700;
  border-top: 1px solid #ddd;
}
</style>
