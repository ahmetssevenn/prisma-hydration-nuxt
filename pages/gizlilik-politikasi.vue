<script setup lang="ts">
/** SAYFA: Gizlilik Sözleşmesi (SSG). */
import { PRIVACY } from '~/utils/infoPages'

usePageSeo({ title: 'Gizlilik Sözleşmesi', description: 'Hangi verileri, neden sakladığımız.' })
</script>

<template>
  <InfoArticle title="Gizlilik Sözleşmesi" :sections="PRIVACY" />
</template>
