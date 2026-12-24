<script setup lang="ts">
/** SAYFA: Hakkımızda (SSG). */
import { ABOUT } from '~/utils/infoPages'

usePageSeo({ title: 'Hakkımızda', description: 'PRISMA projesi ve kurgusal markamız hakkında.' })
</script>

<template>
  <InfoArticle title="Hakkımızda" :sections="ABOUT" variant="about" />
</template>
