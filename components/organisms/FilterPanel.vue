<script setup lang="ts">
/** ORGANİZMA: kategori, marka, fiyat ve stok filtreleri. Masaüstünde yan sütunda, mobilde çekmecede kullanılır. */
import type { ProductFacets } from '~/types'

const props = defineProps<{
  facets: ProductFacets
  selectedBrands: string[]
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  hideBrands?: boolean
}>()
const emit = defineEmits<{ toggleBrand: [slug: string]; price: [min: string, max: string]; stock: [value: boolean]; clear: [] }>()

const toText = (value?: number) => (value === undefined ? '' : String(value))
const min = ref(toText(props.minPrice))
const max = ref(toText(props.maxPrice))
watch(() => [props.minPrice, props.maxPrice], ([nextMin, nextMax]) => {
  min.value = toText(nextMin)
  max.value = toText(nextMax)
})
const hasFilter = computed(() => props.selectedBrands.length > 0 || props.inStock || props.minPrice !== undefined || props.maxPrice !== undefined)
</script>

<template>
  <div>
    <FilterGroup title="Alt Kategoriler">
      <BaseLink v-for="category in facets.categories" :key="category.slug" :to="`/kategori/${category.slug}`" class="filter-panel__link">
        {{ category.name }} <span>( {{ category.count }} )</span>
      </BaseLink>
    </FilterGroup>
    <FilterGroup v-if="!hideBrands" title="Marka">
      <BaseCheckbox v-for="brand in facets.brands" :key="brand.slug" :model-value="selectedBrands.includes(brand.slug)" @update:model-value="emit('toggleBrand', brand.slug)">
        {{ brand.name }} ( {{ brand.count }} )
      </BaseCheckbox>
    </FilterGroup>
    <FilterGroup title="Fiyat">
      <form class="filter-panel__price" @submit.prevent="emit('price', min, max)">
        <BaseInput v-model="min" variant="underline" inputmode="numeric" pattern="[0-9]*" :placeholder="`En az ${facets.price.min}`" aria-label="En düşük fiyat" />
        <BaseInput v-model="max" variant="underline" inputmode="numeric" pattern="[0-9]*" :placeholder="`En çok ${facets.price.max}`" aria-label="En yüksek fiyat" />
        <BaseButton type="submit" variant="black" size="sm">Uygula</BaseButton>
      </form>
    </FilterGroup>
    <FilterGroup title="Stok">
      <BaseCheckbox :model-value="inStock" @update:model-value="emit('stock', $event)">Yalnızca stoktakiler</BaseCheckbox>
    </FilterGroup>
    <BaseButton v-if="hasFilter" variant="black" size="sm" block @click="emit('clear')">Filtreleri temizle</BaseButton>
  </div>
</template>

<style scoped>
.filter-panel__link:hover {
  text-decoration: underline;
}

.filter-panel__link span {
  color: #6b6b6b;
}

.filter-panel__price {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.filter-panel__price button {
  grid-column: span 2;
}
</style>
