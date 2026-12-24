<script setup lang="ts">
/** SAYFA: Üyelik Sözleşmesi (SSG). */
import { MEMBERSHIP } from '~/utils/infoPages'

usePageSeo({ title: 'Üyelik Sözleşmesi', description: 'Hesap açarken geçerli olan örnek üyelik koşulları.' })
</script>

<template>
  <InfoArticle title="Üyelik Sözleşmesi" :sections="MEMBERSHIP" />
</template>
