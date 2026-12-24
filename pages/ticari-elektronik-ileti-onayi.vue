<script setup lang="ts">
/** SAYFA: Ticari Elektronik İleti Onayı (SSG). */
import { MARKETING } from '~/utils/infoPages'

usePageSeo({ title: 'Ticari Elektronik İleti Onayı', description: 'Kampanya iletileri için onay metni örneği.' })
</script>

<template>
  <InfoArticle title="Ticari Elektronik İleti Onayı" :sections="MARKETING" />
</template>
