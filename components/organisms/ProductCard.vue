<script setup lang="ts">
/**
 * ORGANİZMA: ürün kartı.
 *  variant: slider → ana sayfa şeridi, grid → listeleme, search → arama paneli
 */
import type { Product } from '~/types'

const props = withDefaults(defineProps<{ product: Product; variant?: 'slider' | 'grid' | 'search' }>(), { variant: 'slider' })

const ui = useUiStore()
const { addAndShowCart } = useCart()
const { isFavorite, toggleFavorite } = useFavorites()

const link = computed(() => `/urun/${props.product.slug}`)
const firstVariant = computed(() => props.product.variants[0])
const inStock = computed(() => props.product.variants.some((variant) => variant.stock > 0))
</script>

<template>
  <article class="product-card" :class="`product-card--${variant}`">
    <div class="product-card__media">
      <BaseLink :to="link" tabindex="-1" aria-hidden="true" draggable="false">
        <BaseImage :src="product.images[0]?.src ?? ''" :alt="product.name" ratio="1:1" class="product-card__image" />
        <span v-if="!inStock" class="product-card__stock"><BaseBadge class="product-card__badge">Tükendi</BaseBadge></span>
      </BaseLink>
      <div class="product-card__tools">
        <button type="button" :class="{ 'is-active': isFavorite(product.id) }" :aria-pressed="isFavorite(product.id)" :aria-label="`${product.name} favorilere ekle`" @click="toggleFavorite(product)">
          <BaseIcon name="heart" :size="20" />
        </button>
        <button type="button" :aria-label="`${product.name} hızlı önizleme`" @click="ui.openQuickView(product)"><BaseIcon name="eye" :size="20" /></button>
      </div>
      <div class="product-card__overlay">
        <BaseButton v-if="inStock" variant="black" size="overlay" block @click="addAndShowCart(product)">SEPETE EKLE</BaseButton>
        <BaseButton v-else variant="muted" size="overlay" block disabled>STOKTA YOK</BaseButton>
      </div>
    </div>
    <BaseLink :to="link" class="product-card__info" draggable="false">
      <p class="product-card__brand">{{ product.brandName }}</p>
      <h3 class="product-card__name" :title="product.name">{{ product.name }}</h3>
      <ProductRating :rating="product.rating" :count="product.reviewCount" />
      <ProductPrice v-if="firstVariant" :price="firstVariant.price" :list-price="firstVariant.listPrice" :compact="variant === 'grid'" />
    </BaseLink>
  </article>
</template>

<style scoped>
.product-card {
  position: relative;
  display: block;
  overflow: hidden;
  -webkit-user-drag: none;
}

.product-card__media {
  position: relative;
}

.product-card__image :deep(img) {
  background-color: #fff;
}

/* "Tükendi" durumunda görselin üstüne yarı saydam açık gri katman gelir */
.product-card__stock {
  position: absolute;
  inset: 0;
  z-index: 2;
  background-color: hsla(0, 0%, 95%, 0.53);
}

.product-card__badge {
  position: absolute;
  top: 0;
  right: 0;
}

/* Hover'da görselin altından yukarı kayarak beliren buton */
.product-card__overlay {
  position: absolute;
  bottom: 0.5rem;
  left: 5%;
  z-index: 1;
  width: 90%;
  visibility: hidden;
  opacity: 0;
  transition: all 0.3s;
}

.product-card:hover .product-card__overlay {
  bottom: 1rem;
  visibility: visible;
  opacity: 1;
}

.product-card__info {
  position: relative;
}

.product-card__brand {
  margin-top: 5px;
  overflow: hidden;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: var(--color-primary);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.product-card__name {
  overflow: hidden;
  font-size: 11px;
  font-weight: 500;
  line-height: 16.5px;
  color: #000;
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* ---- Listeleme sayfası (orijinal .category-products-info-main) ---- */
.product-card--grid {
  --price-color: #000;
  --discount-price-color: #101010;
}

.product-card--grid .product-card__brand {
  font-size: 15px;
  line-height: 22.5px;
  color: #101010;
}

.product-card--grid .product-card__name {
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #101010;
  white-space: normal;
}

.product-card--grid :deep(.product-rating__count) {
  color: #101010;
}

.product-card--grid :deep(.product-price:not(.product-price--discounted) .price-text) {
  color: #101010;
}

.product-card--grid .product-card__overlay :deep(.base-button) {
  height: 44px;
}

/* ---- Arama katmanı ---- */
.product-card--search {
  padding: 6px;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
}

.product-card--search .product-card__overlay {
  position: relative;
  bottom: auto;
  left: auto;
  width: 100%;
  margin-top: 8px;
  visibility: visible;
  opacity: 1;
}

.product-card--search:hover .product-card__overlay {
  bottom: auto;
}

.product-card--search .product-card__brand {
  font-size: 12px;
  line-height: 18px;
}

.product-card--search .product-card__name {
  font-size: 11px;
  white-space: normal;
}

@media (max-width: 650px) {
  /* Orijinal: .product-list-item-info svg { 14px; margin-top: 5px } */
  .product-card {
    --star-size: 14px;
  }

  .product-card__info :deep(.star-rating__svg) {
    margin-top: 5px;
  }

  .product-card__brand {
    font-size: 14px;
    line-height: 21px;
  }

  .product-card__name {
    font-size: 13px;
    line-height: 19.5px;
  }

  .product-card__overlay {
    display: none;
  }

  .product-card--search .product-card__overlay {
    display: block;
  }

  .product-card--grid .product-card__brand {
    font-size: 14px;
    line-height: 21px;
  }

  .product-card--grid .product-card__name {
    font-size: 13px;
    line-height: 19.5px;
  }
}

.product-card__info {
  display: block;
}

/* Katman bağlantının içinde; tıklamayı engellemesin, düğmeler üstte kalsın */
.product-card__overlay {
  z-index: 3;
}

.product-card__tools {
  position: absolute;
  top: 6px;
  left: 6px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 6px;
  opacity: 0;
  transition: opacity 0.3s;
}

.product-card__tools button {
  display: flex;
  padding: 6px;
  color: #232323;
  background-color: #fff;
  border-radius: 50%;
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.2);
}

.product-card__tools .is-active {
  color: var(--color-danger);
}

.product-card:hover .product-card__tools,
.product-card:focus-within .product-card__tools,
.product-card:focus-within .product-card__overlay {
  visibility: visible;
  opacity: 1;
}

/* Dokunmatik ekranda hover olmadığı için araçlar hep görünür */
@media (hover: none), (max-width: 650px) {
  .product-card__tools {
    opacity: 1;
  }
}
</style>
