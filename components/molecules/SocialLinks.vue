<script setup lang="ts">
/** MOLEKÜL: sosyal medya ikonları. Atomlar: BaseLink, BaseIcon. */
import type { IconName } from '~/utils/icons'

defineProps<{ links: { icon: IconName; href: string; label: string }[] }>()
</script>

<template>
  <ul class="social-links">
    <li v-for="link in links" :key="link.icon">
      <BaseLink :to="link.href" :aria-label="link.label" class="social-links__link"><BaseIcon :name="link.icon" :size="29" color="#fff" /></BaseLink>
    </li>
  </ul>
</template>

<style scoped>
.social-links {
  display: flex;
  flex-wrap: wrap;
}

.social-links li {
  margin-right: 24px;
  transition: all 0.3s;
}

.social-links li:hover {
  transform: scale(1.2);
}

.social-links__link {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
}
</style>
