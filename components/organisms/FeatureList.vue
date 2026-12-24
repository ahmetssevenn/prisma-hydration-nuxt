<script setup lang="ts">
/** ORGANİZMA: güven şeridi (SSL, kargo, iade). */
import { FEATURES } from '~/utils/siteContent'
</script>

<template>
  <section class="container feature-list">
    <div class="feature-list__grid"><FeatureItem v-for="feature in FEATURES" :key="feature.text" v-bind="feature" /></div>
  </section>
</template>

<style scoped>
.feature-list {
  margin-top: 32px;
  margin-bottom: 32px;
  padding: 16px;
}

.feature-list__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 75%;
  margin: 0 auto;
}

@media (max-width: 639px) {
  .feature-list__grid {
    width: 100%;
  }
}
</style>
