<script setup lang="ts">
/** MOLEKÜL: sepet satırı. Atomlar: BaseImage, BaseLink, BaseIcon, PriceText; molekül: QuantitySelector. */
import type { CartItem } from '~/types'

defineProps<{ item: CartItem }>()
defineEmits<{ quantity: [value: number]; remove: [] }>()
</script>

<template>
  <article class="cart-item">
    <BaseLink :to="`/urun/${item.product.slug}`" class="cart-item__image" tabindex="-1" aria-hidden="true">
      <BaseImage :src="item.product.images[0]?.src ?? ''" alt="" ratio="1:1" />
    </BaseLink>
    <div class="cart-item__body">
      <BaseLink :to="`/urun/${item.product.slug}`" class="cart-item__name">{{ item.product.name }}</BaseLink>
      <p class="cart-item__variant">{{ item.product.variantLabel }}: {{ item.variant.label }}</p>
      <div class="cart-item__row">
        <QuantitySelector :model-value="item.quantity" :max="Math.min(MAX_QUANTITY, item.variant.stock)" @update:model-value="$emit('quantity', $event)" />
        <PriceText :value="item.variant.price * item.quantity" class="cart-item__price" />
      </div>
    </div>
    <button type="button" class="cart-item__remove" :aria-label="`${item.product.name} ürününü sepetten çıkar`" @click="$emit('remove')"><BaseIcon name="trash" :size="18" /></button>
  </article>
</template>

<style scoped>
.cart-item {
  position: relative;
  display: flex;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid #e5e5e5;
}

.cart-item__image {
  flex-shrink: 0;
  width: 88px;
}

.cart-item__body {
  flex: 1;
  min-width: 0;
}

.cart-item__name {
  display: block;
  padding-right: 32px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.cart-item__variant {
  margin: 4px 0 8px;
  font-size: 12px;
  color: #6b6b6b;
}

.cart-item__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cart-item__price {
  font-weight: 700;
}

.cart-item__remove {
  position: absolute;
  top: 14px;
  right: 0;
  display: flex;
  padding: 4px;
  color: #6b6b6b;
}

.cart-item__remove:hover {
  color: var(--color-danger);
}
</style>
