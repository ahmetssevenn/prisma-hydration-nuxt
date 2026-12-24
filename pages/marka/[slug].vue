<script setup lang="ts">
/** SAYFA: marka mağazası (SSR). */
const slug = useRoute('marka-slug').params.slug
const api = useApi()
const { data: brand, error } = await useLazyAsyncData(`brand:${slug}`, () => api.getBrand(slug))
useNotFound(error, 'Marka')

usePageSeo({ title: () => (brand.value ? `${brand.value.name} Ürünleri` : 'Marka'), description: () => brand.value?.description ?? '' })
</script>

<template>
  <div>
    <header class="brand-page" :style="{ backgroundColor: brand?.color ?? '#232323' }">
      <div class="container">
        <p class="brand-page__name">{{ brand?.name }}</p>
        <p>{{ brand?.description }}</p>
      </div>
    </header>
    <ProductListing :title="`${brand?.name ?? ''} Ürünleri`" :scope="{ brand: slug }" />
  </div>
</template>

<style scoped>
.brand-page {
  padding: 48px 16px;
  color: #fff;
  text-align: center;
}

.brand-page__name {
  font-size: 48px;
  font-weight: 900;
  line-height: 1.2;
  letter-spacing: 0.05em;
}
</style>
