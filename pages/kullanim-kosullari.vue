<script setup lang="ts">
/** SAYFA: Kullanım Koşulları (SSG). */
import { TERMS } from '~/utils/infoPages'

usePageSeo({ title: 'Kullanım Koşulları', description: 'Siteyi kullanırken geçerli olan kurallar.' })
</script>

<template>
  <InfoArticle title="Kullanım Koşulları" :sections="TERMS" />
</template>
