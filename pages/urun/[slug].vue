<script setup lang="ts">
/** SAYFA: ürün detayı (SSR). Ürün, benzer ürünler ve örnek yorumlar birlikte çekilir. */
const slug = useRoute('urun-slug').params.slug
const api = useApi()
const catalog = useCatalogStore()

const { data, error, refresh } = await useLazyAsyncData(`product:${slug}`, async () => {
  const [product, related, reviews] = await Promise.all([api.getProduct(slug), api.getRelatedProducts(slug), api.getProductReviews(slug)])
  return { product, related, reviews: reviews.data }
})
useNotFound(error, 'Ürün')

onMounted(() => {
  watch(() => data.value?.product, (product) => product && catalog.addRecent(product), { immediate: true })
})

const product = computed(() => data.value?.product)
usePageSeo({ title: () => product.value?.name ?? 'Ürün', description: () => product.value?.description[0] ?? '', image: () => product.value?.images[0]?.src })
</script>

<template>
  <div>
    <ErrorState v-if="error" @retry="refresh()" />
    <div v-else-if="!data" class="container product-page__grid" aria-busy="true"><BaseSkeleton height="480px" /><BaseSkeleton height="480px" /></div>
    <template v-else>
      <div class="container product-page">
        <Breadcrumbs
          :items="[{ label: 'Tüm Ürünler', href: '/tum-urunler' }, { label: data.product.categoryName, href: `/kategori/${data.product.categorySlug}` }, { label: data.product.name }]"
        />
        <div class="product-page__grid">
          <ProductGallery :images="data.product.images" />
          <ProductInfo :product="data.product" />
        </div>
      </div>
      <ProductReviews :product="data.product" :catalog-reviews="data.reviews" />
      <ProductSlider v-if="data.related.length" title="Benzer Ürünler" :products="data.related" background="#f3f3f3" arrow-variant="bordered" name-size="large" />
    </template>
  </div>
</template>

<style scoped>
.product-page {
  padding: 16px;
}

.product-page__grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 32px;
  margin-top: 16px;
}

@media (max-width: 1023px) {
  .product-page__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .product-page__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
