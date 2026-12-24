<script setup lang="ts">
/** SAYFA: arama sonuçları (SSR). Arama metni ?q= parametresindedir. */
const route = useRoute()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))
const title = computed(() => (q.value ? `"${q.value}" için sonuçlar` : 'Arama'))
usePageSeo({ title, description: () => `${title.value} – PRISMA` })
useHead({ meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <div>
    <ProductListing v-if="q" :title="title" />
    <div v-else class="container"><h1 class="sr-only">Arama</h1><EmptyState title="Ne aramıştınız?" text="Üst menüdeki arama simgesinden ürün, kategori veya marka arayabilirsiniz." action-label="TÜM ÜRÜNLER" /></div>
  </div>
</template>
