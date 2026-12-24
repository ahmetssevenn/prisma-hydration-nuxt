<script setup lang="ts">
/** SAYFA: sık sorulan sorular (SSG). */
import { FAQ } from '~/utils/infoPages'

usePageSeo({ title: 'Sık Sorulan Sorular', description: 'Sipariş, kargo, iade ve hesapla ilgili sorular.' })
</script>

<template>
  <InfoArticle title="Sık Sorulan Sorular">
    <details v-for="item in FAQ" :key="item.question" class="faq">
      <summary>{{ item.question }}</summary>
      <p>{{ item.answer }}</p>
    </details>
  </InfoArticle>
</template>

<style scoped>
.faq {
  max-width: 820px;
  padding: 16px 0;
  border-bottom: 1px solid #e5e5e5;
}

.faq summary {
  font-weight: 500;
  cursor: pointer;
}

.faq p {
  margin-top: 8px;
  font-size: 14px;
}
</style>
