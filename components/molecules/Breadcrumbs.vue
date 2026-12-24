<script setup lang="ts">
/** MOLEKÜL: "Anasayfa › Kategori › Ürün" yolu. Atomlar: BaseLink, BaseIcon. */
import type { BreadcrumbItem } from '~/types'

defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav class="breadcrumbs" aria-label="Sayfa yolu">
    <ol>
      <li v-for="(item, i) in items" :key="item.label" class="breadcrumbs__item">
        <BaseIcon v-if="i > 0" name="ion-forward" :size="13" />
        <BaseLink v-if="item.href" :to="item.href">{{ item.label }}</BaseLink>
        <span v-else class="breadcrumbs__current" aria-current="page">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumbs ol {
  display: flex;
  flex-wrap: wrap;
  gap: 0 8px;
}

.breadcrumbs__item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  line-height: 22.5px;
  color: #2c2c2c;
}

.breadcrumbs__item a:hover {
  text-decoration: underline;
}

.breadcrumbs__current {
  color: #6b6b6b;
}

@media (max-width: 650px) {
  .breadcrumbs__item {
    font-size: 13px;
    line-height: 19.5px;
  }
}
</style>
