<script setup lang="ts">
/** 404 ve genel hata sayfası. */
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const isNotFound = computed(() => props.error.statusCode === 404)
const title = computed(() => (isNotFound.value ? 'Sayfa bulunamadı' : 'Bir şeyler ters gitti'))
useHead({ title, meta: [{ name: 'robots', content: 'noindex' }] })

const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <main class="error-page">
    <BaseLogo :width="140" />
    <p class="error-page__code">{{ error.statusCode }}</p>
    <h1>{{ title }}</h1>
    <p>{{ isNotFound ? 'Aradığınız sayfa taşınmış veya kaldırılmış olabilir.' : 'Beklenmeyen bir hata oluştu. Lütfen biraz sonra tekrar deneyin.' }}</p>
    <BaseButton variant="black" @click="goHome">ANASAYFAYA DÖN</BaseButton>
  </main>
</template>

<style scoped>
.error-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: 100vh;
  padding: 24px;
  text-align: center;
}

.error-page__code {
  font-size: 96px;
  font-weight: 900;
  line-height: 1;
}

.error-page h1 {
  font-size: 24px;
  font-weight: 600;
}
</style>
