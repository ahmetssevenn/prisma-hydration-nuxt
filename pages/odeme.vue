<script setup lang="ts">
/** SAYFA: ödeme akışının üst rotası (CSR). Adımlar iç içe rotalardır: adres → kargo → kart. */
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty', 'checkout-step'] })
useHead({ title: 'Ödeme' })
const checkout = useCheckoutStore()
const cart = useCartStore()
</script>

<template>
  <div class="split">
    <NuxtPage />
    <OrderSummary :totals="checkout.totals" :coupon-code="cart.coupon?.code">
      <ul class="checkout-items">
        <li v-for="item in cart.items" :key="`${item.productId}-${item.variantId}`">{{ item.quantity }} × {{ item.product.name }} ({{ item.variant.label }})</li>
      </ul>
    </OrderSummary>
  </div>
</template>

<style scoped>
.checkout-items {
  font-size: 13px;
  line-height: 20px;
  color: #555;
}
</style>
