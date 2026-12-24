<script setup lang="ts">
/** SAYFA: kategori listeleme (SSR). */
const slug = useRoute('kategori-slug').params.slug
const api = useApi()
const { data: category, error } = await useLazyAsyncData(`category:${slug}`, () => api.getCategory(slug))
useNotFound(error, 'Kategori')

usePageSeo({ title: () => category.value?.name ?? 'Kategori', description: () => category.value?.description ?? '', image: () => category.value?.image })
</script>

<template>
  <div>
    <div class="container category-page">
      <Breadcrumbs :items="[{ label: 'Tüm Ürünler', href: '/tum-urunler' }, { label: category?.name ?? '…' }]" />
      <p>{{ category?.description }}</p>
    </div>
    <ProductListing :title="category?.name ?? '…'" :scope="{ category: slug }" />
  </div>
</template>

<style scoped>
.category-page {
  padding: 16px 16px 0;
}

.category-page p {
  margin-top: 8px;
  font-size: 14px;
  color: #555;
}
</style>
