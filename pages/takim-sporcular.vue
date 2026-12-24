<script setup lang="ts">
/** SAYFA: Team+ sporcular (SSG). Kişiler kurgusaldır. */
import { ATHLETES } from '~/utils/infoPages'

usePageSeo({ title: 'Team+ Sporcular', description: 'PRISMA Team+ kadrosundaki kurgusal sporcular.' })
</script>

<template>
  <InfoArticle title="Team+ Sporcular" intro="Aşağıdaki kadro bu proje için uydurulmuştur; gerçek kişilerle ilgisi yoktur.">
    <ul class="athletes">
      <li v-for="athlete in ATHLETES" :key="athlete.name">
        <span class="athletes__avatar" :style="{ backgroundColor: athlete.color }" aria-hidden="true">{{ athlete.name[0] }}</span>
        <strong>{{ athlete.name }}</strong>
        <span>{{ athlete.sport }}</span>
        <BaseLink :to="`/urun/${athlete.favorite.slug}`">Favorisi: {{ athlete.favorite.label }}</BaseLink>
      </li>
    </ul>
  </InfoArticle>
</template>

<style scoped>
.athletes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
  margin-top: 24px;
}

.athletes li {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 24px;
  font-size: 14px;
  background-color: #f7f7f7;
}

.athletes__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 96px;
  height: 96px;
  font-size: 40px;
  font-weight: 900;
  color: #fff;
  border-radius: 50%;
}

.athletes a {
  font-size: 13px;
  text-decoration: underline;
}
</style>
