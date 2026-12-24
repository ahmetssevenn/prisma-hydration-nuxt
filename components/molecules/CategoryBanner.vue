<script setup lang="ts">
/** MOLEKÜL: kare banner ve isteğe bağlı butonu. Atomlar: BaseImage, BaseLink, BaseButton. */
import type { Banner } from '~/types'

defineProps<{ banner: Banner }>()
</script>

<template>
  <div class="category-banner">
    <BaseLink :to="banner.href" class="category-banner__media" draggable="false">
      <BaseImage :src="banner.image" :alt="banner.alt" ratio="1:1" zoom />
    </BaseLink>
    <div v-if="banner.buttonLabel" class="category-banner__outside">
      <BaseButton :to="banner.href" variant="dark">{{ banner.buttonLabel }}</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.category-banner__media {
  position: relative;
  display: block;
  overflow: hidden;
}

.category-banner__media:hover :deep(.is-zoomable) {
  transform: scale(1.1);
}

.category-banner__outside {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin-top: 16px;
}

.category-banner__outside :deep(.base-button) {
  margin-top: 10px;
}
</style>
