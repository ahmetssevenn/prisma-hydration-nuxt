<script setup lang="ts">
/** SAYFA: sepet (CSR). */
useHead({ title: 'Sepetim' })
const cart = useCartStore()
const ready = ref(false)
onMounted(async () => {
  await cart.init()
  ready.value = true
})
</script>

<template>
  <section class="container cart-page">
    <h1>Sepetim <small v-if="cart.count">{{ cart.count }} ürün</small></h1>
    <BaseSpinner v-if="!ready || cart.loading" />
    <ErrorState v-else-if="cart.failed" message="Sepet yüklenemedi." @retry="cart.reload()" />
    <EmptyState v-else-if="cart.isEmpty" icon="cart" title="Sepetiniz boş" text="Ürünleri inceleyip sepetinize ekleyebilirsiniz." action-label="ALIŞVERİŞE BAŞLA" />
    <div v-else class="split">
      <div>
        <CartItemRow v-for="item in cart.items" :key="`${item.productId}-${item.variantId}`" :item="item" @quantity="cart.setQuantity(item, $event)" @remove="cart.remove(item)" />
      </div>
      <OrderSummary :totals="cart.totals" :coupon-code="cart.coupon?.code">
        <CouponForm />
        <BaseButton to="/odeme/adres" variant="black" size="lg" block>Ödemeye Geç</BaseButton>
      </OrderSummary>
    </div>
  </section>
</template>

<style scoped>
.cart-page {
  padding: 32px 16px 64px;
}

.cart-page h1 {
  margin-bottom: 16px;
  font-size: 30px;
}

.cart-page small {
  font-size: 13px;
  color: #6b6b6b;
}
</style>
