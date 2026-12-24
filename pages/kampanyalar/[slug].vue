<script setup lang="ts">
/** SAYFA: kampanya detayı ve ürünleri (SSR). */
const slug = useRoute('kampanyalar-slug').params.slug
const api = useApi()
const { data: campaign, error } = await useLazyAsyncData(`campaign:${slug}`, () => api.getCampaign(slug))
useNotFound(error, 'Kampanya')

usePageSeo({ title: () => campaign.value?.title ?? 'Kampanya', description: () => campaign.value?.summary ?? '', image: () => campaign.value?.image })
</script>

<template>
  <div>
    <div class="campaign-page"><BaseImage v-if="campaign" :src="campaign.image" :mobile-src="campaign.mobileImage" :alt="campaign.title" fill eager /></div>
    <div class="container campaign-page__text">
      <Breadcrumbs :items="[{ label: 'Kampanyalar', href: '/kampanyalar' }, { label: campaign?.title ?? '…' }]" />
      <p v-if="campaign">{{ campaign.summary }} Son gün: {{ formatDate(campaign.endsAt) }}.</p>
    </div>
    <ProductListing :title="campaign?.title ?? '…'" :scope="{ campaign: slug }" />
  </div>
</template>

<style scoped>
.campaign-page {
  position: relative;
  aspect-ratio: 20 / 7;
  background-color: #eee;
}

.campaign-page__text {
  padding: 16px 16px 0;
}

.campaign-page__text p {
  margin-top: 8px;
  font-size: 14px;
}

@media (max-width: 650px) {
  .campaign-page {
    aspect-ratio: 4 / 3;
  }
}
</style>
