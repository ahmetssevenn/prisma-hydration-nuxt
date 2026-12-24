<script setup lang="ts">
/** SAYFA: ana sayfa (SSR). */
const api = useApi()

const { data, error, refresh } = await useLazyAsyncData('home', async () => {
  const [banners, hydration, bestSellers] = await Promise.all([
    api.getBanners(),
    api.getProducts({ category: 'hidrasyon-icecekleri', sort: 'oldest', limit: 10 }),
    api.getBestSellers(),
  ])
  return {
    hero: banners.filter((b) => b.placement === 'hero'),
    squares: banners.filter((b) => b.placement === 'category'),
    gallery: banners.filter((b) => b.placement === 'gallery'),
    hydration: hydration.data,
    bestSellers,
  }
})

usePageSeo({ title: 'Hidrasyon ve Sporcu İçecekleri', description: 'Elektrolitli içecekler, protein ürünleri ve spor aksesuarları. Tüm ürünlerde ücretsiz kargo.' })
</script>

<template>
  <div>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSkeleton v-else-if="!data" height="40vw" />
    <template v-else>
      <HeroSlider :banners="data.hero" />
      <div class="container home__title"><SectionTitle text="H Y D R A T I O N" label="Hydration" /></div>
      <ProductSlider :products="data.hydration" />
      <CategoryBannerSlider :banners="data.squares" />
      <ImageGallery :items="data.gallery" />
      <FeatureList />
      <ProductSlider :products="data.bestSellers" title="Çok Satanlar" background="#f5f5f5" arrow-variant="boxed" />
    </template>
  </div>
</template>

<style scoped>
.home__title {
  margin-top: 16px;
  margin-bottom: 16px;
  padding: 16px;
}
</style>
