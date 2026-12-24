<script setup lang="ts">
/** SAYFA: sık sorulan sorular (SSG). */
import { FAQ } from '~/utils/infoPages'

usePageSeo({ title: 'Sıkça Sorulan Sorular', description: 'Sipariş, kargo, iade ve hesapla ilgili sorular.' })
</script>

<template>
  <InfoArticle title="Sıkça Sorulan Sorular" variant="form">
    <div class="faq">
      <details v-for="item in FAQ" :key="item.question">
        <summary><BaseIcon name="chevron-right" :size="18" />{{ item.question }}</summary>
        <p>{{ item.answer }}</p>
      </details>
    </div>
  </InfoArticle>
</template>

<style scoped>
.faq {
  display: grid;
  gap: 16px;
  max-width: 587px;
  margin: 0 auto;
}

.faq summary {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 45px;
  padding: 8px 12px;
  font-size: 15px;
  letter-spacing: 0.02em;
  list-style: none;
  cursor: pointer;
  background-color: #ebebeb;
}

.faq summary::-webkit-details-marker {
  display: none;
}

.faq [open] summary :deep(svg) {
  transform: rotate(90deg);
}

.faq p {
  padding: 12px 12px 4px 46px;
  line-height: 20px;
}
</style>
