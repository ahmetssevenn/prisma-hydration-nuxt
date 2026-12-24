<script setup lang="ts">
/** ORGANİZMA: ürün bilgisi ve satın alma. Ürün detayında ve hızlı önizlemede (compact) kullanılır. */
import type { Product } from '~/types'
import { PRODUCT_FEATURES } from '~/utils/siteContent'

const props = defineProps<{ product: Product; compact?: boolean }>()

const toast = useToast()
const { addToCart, addAndShowCart } = useCart()
const { isFavorite, toggleFavorite } = useFavorites()

const firstInStock = (product: Product) => (product.variants.find((v) => v.stock > 0) ?? product.variants[0])?.id ?? ''
const variantId = ref(firstInStock(props.product))
const quantity = ref(1)
const variant = computed(() => props.product.variants.find((v) => v.id === variantId.value))
const inStock = computed(() => (variant.value?.stock ?? 0) > 0)
watch(variantId, () => (quantity.value = 1))

async function buyNow() {
  if (await addToCart(props.product, variant.value, quantity.value)) await navigateTo('/odeme/adres')
}
const shareUrl = computed(() => `https://wa.me/?text=${encodeURIComponent(props.product.name)}`)
</script>

<template>
  <div class="product-info">
    <div class="product-info__head">
      <div class="product-info__names">
        <BaseLink :to="`/marka/${product.brandSlug}`" class="product-info__brand">{{ product.brandName }}</BaseLink>
        <component :is="compact ? 'h3' : 'h1'" class="product-info__name">{{ product.name }}</component>
      </div>
      <button type="button" class="product-info__fav" :class="{ 'is-active': isFavorite(product.id) }" :aria-pressed="isFavorite(product.id)" aria-label="Favorilere ekle" @click="toggleFavorite(product)">
        <BaseIcon name="heart" :size="25" />
      </button>
    </div>
    <ProductRating :rating="product.rating" :count="product.reviewCount" class="product-info__rating" />
    <p class="product-info__barcode">Barkod: {{ product.barcode }}</p>
    <ProductPrice v-if="variant" :price="variant.price" :list-price="variant.listPrice" size="lg" />

    <VariantSelect v-if="product.variants.length > 1" v-model="variantId" :label="product.variantLabel" :variants="product.variants" class="product-info__variants" />

    <div v-if="!compact" class="product-info__share">
      Paylaş:
      <BaseLink :to="shareUrl" aria-label="WhatsApp ile paylaş"><BaseIcon name="whatsapp" :size="25" /></BaseLink>
    </div>

    <div class="product-info__buy">
      <template v-if="inStock">
        <div class="product-info__row">
          <QuantitySelector v-model="quantity" :max="Math.min(MAX_QUANTITY, variant?.stock ?? 1)" />
          <span v-if="variant && variant.stock < 10" class="product-info__low">Son {{ variant.stock }} ürün</span>
        </div>
        <BaseButton variant="black" size="lg" block @click="addAndShowCart(product, variant, quantity)">Sepete Ekle</BaseButton>
      </template>
      <BaseButton v-else variant="soft" size="lg" block class="product-info__notify" @click="toast.info('Ürün stoğa girince haber vereceğiz (simülasyon).')">Stoğa Gelince Haber Ver</BaseButton>
      <BaseButton variant="outline" size="lg" block :disabled="!inStock" @click="buyNow"><BaseIcon name="flash" :size="20" /> Hızlı Öde</BaseButton>
    </div>

    <BaseLink v-if="compact" :to="`/urun/${product.slug}`" class="product-info__detail">Ürün detayına git</BaseLink>
    <template v-else>
      <div class="product-info__refund"><FeatureItem v-for="feature in PRODUCT_FEATURES" :key="feature.text" v-bind="feature" layout="row" /></div>
      <section class="product-info__description">
        <h2>Ürün Açıklaması</h2>
        <p v-for="line in product.description" :key="line">{{ line }}</p>
      </section>
    </template>
  </div>
</template>

<style scoped>
.product-info__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.product-info__brand {
  font-size: 21px;
  font-weight: 900;
  line-height: 31.5px;
  color: #202020;
}

.product-info__name {
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: #202020;
}

.product-info__fav {
  display: flex;
}

.product-info__fav.is-active {
  color: var(--color-danger);
}

.product-info__rating {
  margin-top: 8px;
}

.product-info__barcode {
  margin: 16px 0;
  font-size: 13px;
  font-weight: 500;
  color: #6c757d;
}

.product-info__variants {
  margin-top: 24px;
}

.product-info__buy {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 24px 0;
}

.product-info__buy :deep(.base-button) {
  gap: 8px;
}

.product-info__notify {
  cursor: pointer;
}

.product-info__row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 8px;
}

.product-info__low {
  font-size: 13px;
  color: var(--color-danger);
}

.product-info__detail {
  font-size: 14px;
  text-decoration: underline;
}

.product-info__share {
  display: flex;
  margin-top: 24px;
  align-items: center;
  gap: 8px;
}

.product-info__refund {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  padding: 24px 0;
}

.product-info__description {
  font-size: 13px;
  line-height: 20px;
}

.product-info__description h2 {
  margin-bottom: 8px;
  font-size: 15px;
  font-weight: 600;
}

@media (max-width: 650px) {
  .product-info__brand {
    font-size: 18px;
    line-height: 27px;
  }
}
</style>
