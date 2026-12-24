<script setup lang="ts">
/** SAYFA: tüm markalar (SSR). */
const catalog = useCatalogStore()
const { data: brands, error, refresh } = await useLazyAsyncData('brands', () => catalog.loadBrands())
usePageSeo({ title: 'Markalar', description: 'Mağazamızda yer alan tüm markalar.' })
</script>

<template>
  <section class="container brands">
    <h1>Markalar</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="!brands" />
    <ul v-else>
      <li v-for="brand in brands" :key="brand.slug">
        <BaseLink :to="`/marka/${brand.slug}`">
          <strong :style="{ color: brand.color }">{{ brand.name }}</strong>
          <span>{{ brand.description }}</span>
          <small>{{ brand.productCount }} ürün</small>
        </BaseLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.brands {
  padding: 32px 16px 48px;
}

.brands h1 {
  font-size: 30px;
}

.brands ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
  margin-top: 24px;
}

.brands a {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  padding: 24px;
  font-size: 14px;
  border: 1px solid #e5e5e5;
}

.brands a:hover {
  border-color: #000;
}

.brands strong {
  font-size: 26px;
  font-weight: 900;
}

.brands small {
  margin-top: auto;
  color: #6b6b6b;
}
</style>
