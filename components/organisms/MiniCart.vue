<script setup lang="ts">
/** ORGANİZMA: sağdan açılan mini sepet çekmecesi. */
defineEmits<{ close: [] }>()
const cart = useCartStore()
</script>

<template>
  <DialogShell :title="`Sepetim ( ${cart.count} )`" side="right" :width="416" @close="$emit('close')">
    <BaseSpinner v-if="cart.loading" />
    <ErrorState v-else-if="cart.failed" message="Sepet yüklenemedi." @retry="cart.reload()" />
    <EmptyState v-else-if="cart.isEmpty" icon="cart" title="Sepetiniz boş" action-label="ALIŞVERİŞE BAŞLA" @click="$emit('close')" />
    <CartItemRow v-for="item in cart.items" v-else :key="`${item.productId}-${item.variantId}`" :item="item" @quantity="cart.setQuantity(item, $event)" @remove="cart.remove(item)" />
    <template v-if="!cart.isEmpty" #footer>
      <div class="mini-cart__total"><span>Ara toplam</span><PriceText :value="cart.totals.subtotal" /></div>
      <div class="mini-cart__actions">
        <BaseButton to="/sepet" variant="outline" size="lg" block @click="$emit('close')">Sepete Git</BaseButton>
        <BaseButton to="/odeme/adres" variant="black" size="lg" block @click="$emit('close')">Ödemeye Geç</BaseButton>
      </div>
    </template>
  </DialogShell>
</template>

<style scoped>
.mini-cart__total {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-weight: 700;
}

.mini-cart__actions {
  display: flex;
  gap: 8px;
}
</style>
