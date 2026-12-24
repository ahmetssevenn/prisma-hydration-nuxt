<script setup lang="ts">
/** SAYFA: İptal ve İade Koşulları (SSG). */
import { RETURNS } from '~/utils/infoPages'

usePageSeo({ title: 'İptal ve İade Koşulları', description: 'İptal, iade ve değişim adımları.' })
</script>

<template>
  <InfoArticle title="İptal ve İade Koşulları" :sections="RETURNS" />
</template>
