<script setup lang="ts">
/** SAYFA: KVKK Aydınlatma Metni (SSG). */
import { KVKK } from '~/utils/infoPages'

usePageSeo({ title: 'KVKK Aydınlatma Metni', description: 'Kişisel verilerin işlenmesine ilişkin örnek aydınlatma metni.' })
</script>

<template>
  <InfoArticle title="KVKK Aydınlatma Metni" :sections="KVKK" />
</template>
