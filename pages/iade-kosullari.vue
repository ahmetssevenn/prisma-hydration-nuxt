<script setup lang="ts">
/** SAYFA: İptal & İade Politikası (SSG). */
import { RETURNS } from '~/utils/infoPages'

usePageSeo({ title: 'İptal & İade Politikası', description: 'İptal, iade ve değişim adımları.' })
</script>

<template>
  <InfoArticle title="İptal & İade Politikası" :sections="RETURNS" />
</template>
