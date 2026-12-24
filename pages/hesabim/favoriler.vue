<script setup lang="ts">
/** SAYFA: favori ürünler. Kimlikler Firestore'dan, ürün bilgisi Express API'den gelir. */
import type { Product } from '~/types'

useHead({ title: 'Favorilerim' })
const api = useApi()
const favorites = useFavoritesStore()

const { data: products, error, refresh } = useAsyncData(
  'favorite-products',
  async (): Promise<Product[]> => {
    await favorites.init()
    if (!favorites.productIds.length) return []
    return (await api.getProducts({ ids: favorites.productIds.join(','), limit: 60 })).data
  },
  { server: false, getCachedData: () => undefined },
)
// Kalbe basılan ürün listeden hemen düşsün
const visible = computed(() => products.value?.filter((p) => favorites.has(p.id)) ?? [])
</script>

<template>
  <section>
    <h1 class="page-title">Favorilerim</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <ProductGrid v-else-if="!products" :products="[]" :columns="3" loading />
    <EmptyState v-else-if="!visible.length" icon="heart" title="Favori ürününüz yok" text="Ürünlerdeki kalp simgesiyle ekleyebilirsiniz." action-label="ÜRÜNLERE GÖZ AT" />
    <ProductGrid v-else :products="visible" :columns="3" />
  </section>
</template>
