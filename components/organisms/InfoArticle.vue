<script setup lang="ts">
/** ORGANİZMA: bilgilendirme sayfalarının ortak metin düzeni. */
import type { InfoSection } from '~/types'

defineProps<{ title: string; intro?: string; sections?: InfoSection[] }>()
</script>

<template>
  <article class="container info">
    <Breadcrumbs :items="[{ label: 'Anasayfa', href: '/' }, { label: title }]" />
    <h1>{{ title }}</h1>
    <p v-if="intro" class="info__intro">{{ intro }}</p>
    <section v-for="section in sections" :key="section.heading">
      <h2>{{ section.heading }}</h2>
      <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
    </section>
    <slot />
  </article>
</template>

<style scoped>
.info {
  min-height: 40vh;
  margin-bottom: 48px;
  padding: 24px 16px 0;
  color: #333;
}

.info h1 {
  margin: 24px 0 16px;
  font-size: 28px;
  font-weight: 600;
  color: #232323;
}

.info h2 {
  margin: 24px 0 8px;
  font-size: 17px;
  font-weight: 600;
  color: #232323;
}

.info p {
  max-width: 820px;
  margin-bottom: 8px;
  font-size: 14px;
  line-height: 1.7;
}
</style>
