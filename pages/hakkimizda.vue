<script setup lang="ts">
/** SAYFA: Biz Kimiz (SSG). */
import { ABOUT } from '~/utils/infoPages'

usePageSeo({ title: 'Biz Kimiz', description: 'PRISMA projesi ve kurgusal markamız hakkında.' })
</script>

<template>
  <InfoArticle title="Biz Kimiz" :sections="ABOUT" />
</template>
