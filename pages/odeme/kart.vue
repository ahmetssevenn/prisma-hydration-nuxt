<script setup lang="ts">
/** SAYFA: ödeme 3. adım, kart bilgisi (simülasyon). */
const checkout = useCheckoutStore()
const cart = useCartStore()

async function pay(cardLast4: string) {
  const order = await checkout.placeOrder(cardLast4)
  // Önce sayfadan ayrıl, sonra temizle: boş sepet ödeme sayfasında görünmesin.
  await navigateTo(`/siparis-onayi/${order.id}`, { replace: true })
  checkout.reset()
  await cart.clear()
}
</script>

<template>
  <section>
    <h1 class="page-title">Ödeme</h1>
    <PaymentForm :pay="pay" />
    <p class="payment-back"><BaseLink to="/odeme/kargo">Kargo seçimine dön</BaseLink></p>
  </section>
</template>

<style scoped>
.payment-back {
  margin-top: 16px;
  font-size: 13px;
  text-decoration: underline;
}
</style>
