<script setup lang="ts">
/** SAYFA: Team+ sporcular (SSG). Kişiler kurgusaldır. */
import { ATHLETES } from '~/utils/infoPages'

usePageSeo({ title: 'Team+ Sporcular', description: 'PRISMA Team+ kadrosundaki kurgusal sporcular.', image: '/images/scenes/takim-hero.svg' })
</script>

<template>
  <div>
    <h1 class="sr-only">Team+ Sporcular</h1>
    <div class="team-hero"><BaseImage src="/images/scenes/takim-hero.svg" mobile-src="/images/scenes/takim-hero-mobil.svg" alt="Team+ sporcular" fill eager /></div>
    <ImageGallery :items="ATHLETES" />
    <p class="container team-note">Kadro bu proje için uydurulmuştur; gerçek kişilerle ilgisi yoktur.</p>
  </div>
</template>

<style scoped>
.team-hero {
  position: relative;
  aspect-ratio: 5 / 2;
  margin-bottom: 24px;
}

.team-note {
  padding: 8px 16px 32px;
  font-size: 12px;
  color: #6b6b6b;
}

@media (max-width: 650px) {
  .team-hero {
    aspect-ratio: 10 / 11;
  }
}
</style>
