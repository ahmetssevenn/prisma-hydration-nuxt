<script setup lang="ts">
/** MOLEKÜL: fiyat; indirim varsa yüzde kutusu ve eski fiyatla birlikte. Atomlar: PriceText, BaseBadge. */
const props = withDefaults(defineProps<{ price: number; listPrice: number; size?: 'md' | 'lg'; compact?: boolean }>(), { size: 'md' })
const percent = computed(() => discountPercent(props.listPrice, props.price))
</script>

<template>
  <div class="product-price" :class="[`product-price--${size}`, { 'is-compact': compact && !percent, 'product-price--discounted': percent }]">
    <div v-if="percent" class="product-price__discount">
      <BaseBadge variant="discount" class="product-price__badge">%{{ percent }}</BaseBadge>
      <div class="product-price__stack">
        <PriceText :value="listPrice" strike class="product-price__old" />
        <PriceText :value="price" class="product-price__new" />
      </div>
    </div>
    <PriceText v-else :value="price" />
  </div>
</template>

<style scoped>
.product-price {
  display: flex;
  align-items: flex-end;
  color: var(--price-color, var(--color-price));
  font-weight: 900;
}

.product-price--md {
  height: 40px;
  margin-top: 10px;
  font-size: 18px;
  line-height: 27px;
}

.product-price--lg {
  font-size: 21px;
  font-weight: 800;
  line-height: 31.5px;
  color: #1f1f1f;
}

.product-price--md.is-compact {
  height: 20px;
}

.product-price__discount {
  display: flex;
  flex-direction: row;
}

.product-price__badge {
  margin-right: 10px;
  line-height: 18px;
}

.product-price__stack {
  display: flex;
  flex-direction: column;
}

.product-price__old {
  display: block;
  font-size: 16px;
  line-height: 15px;
}

.product-price__new {
  display: block;
  color: var(--discount-price-color, #2b2b2b);
}

.product-price--lg .product-price__discount {
  align-items: center;
}

.product-price--lg .product-price__new {
  color: inherit;
}

/* Mobil kart fiyatları (orijinal: fiyat 15px, eski fiyat 13px) */
@media (max-width: 650px) {
  .product-price--md {
    font-size: 15px;
    line-height: 22.5px;
  }

  .product-price--md .product-price__old {
    font-size: 13px;
  }
}
</style>
