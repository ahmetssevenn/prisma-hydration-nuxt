<script setup lang="ts">
/** SAYFA: Gizlilik Politikası (SSG). */
import { PRIVACY } from '~/utils/infoPages'

usePageSeo({ title: 'Gizlilik Politikası', description: 'Hangi verileri, neden sakladığımız.' })
</script>

<template>
  <InfoArticle title="Gizlilik Politikası" :sections="PRIVACY" />
</template>
