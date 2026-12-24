<script setup lang="ts">
/** SAYFA: Mesafeli Satış Sözleşmesi (SSG). */
import { SALES } from '~/utils/infoPages'

usePageSeo({ title: 'Mesafeli Satış Sözleşmesi', description: 'Sipariş öncesi bilgilendirme ve sözleşme örneği.' })
</script>

<template>
  <InfoArticle title="Mesafeli Satış Sözleşmesi" :sections="SALES" />
</template>
