<script setup lang="ts">
/** MOLEKÜL: boş liste ekranı. Atomlar: BaseIcon, BaseButton. */
import type { IconName } from '~/utils/icons'

withDefaults(defineProps<{ icon?: IconName; title: string; text?: string; actionLabel?: string; actionTo?: string }>(), {
  icon: 'search',
  text: '',
  actionLabel: '',
  actionTo: '/tum-urunler',
})
</script>

<template>
  <div class="state">
    <BaseIcon :name="icon" :size="72" color="#b8b8b8" />
    <p class="state__title">{{ title }}</p>
    <p v-if="text" class="state__text">{{ text }}</p>
    <BaseButton v-if="actionLabel" :to="actionTo" variant="black">{{ actionLabel }}</BaseButton>
  </div>
</template>

<style scoped>
.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 48px 16px;
  text-align: center;
}

.state__title {
  font-size: 18px;
  font-weight: 600;
}

.state__text {
  font-size: 14px;
  color: #555;
}
</style>
