<script setup lang="ts">
/** SAYFA: kampanya listesi (SSR). */
const api = useApi()
const { data: campaigns, error, refresh } = await useLazyAsyncData('campaigns', () => api.getCampaigns())
usePageSeo({ title: 'Kampanyalar', description: 'Güncel indirimler ve ürün seçkileri.', image: () => campaigns.value?.[0]?.image })
</script>

<template>
  <section class="container campaigns">
    <h1>Kampanyalar</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="!campaigns" />
    <ul v-else>
      <li v-for="campaign in campaigns" :key="campaign.slug">
        <BaseLink :to="`/kampanyalar/${campaign.slug}`">
          <BaseImage :src="campaign.image" :alt="campaign.title" ratio="20:7" />
          <h2>{{ campaign.title }}</h2>
          <p>{{ campaign.summary }}</p>
          <BaseTag>{{ formatDate(campaign.endsAt) }} tarihine kadar</BaseTag>
        </BaseLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.campaigns {
  padding: 32px 16px 48px;
}

.campaigns h1 {
  font-size: 30px;
}

.campaigns ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(480px, 100%), 1fr));
  gap: 32px 24px;
  margin-top: 24px;
}

.campaigns h2 {
  margin-top: 12px;
  font-size: 20px;
  font-weight: 700;
}

.campaigns p {
  margin: 4px 0 8px;
  font-size: 14px;
}
</style>
