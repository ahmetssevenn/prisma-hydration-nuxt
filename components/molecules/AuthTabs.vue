<script setup lang="ts">
/** MOLEKÜL: "Üye Girişi / Üye Ol" sekmeleri. Atom: BaseLink. */
import type { NavigationLink } from '~/types'

defineProps<{ tabs: NavigationLink[]; current: string }>()
</script>

<template>
  <nav class="auth-tabs" aria-label="Üyelik">
    <BaseLink v-for="tab in tabs" :key="tab.href" :to="tab.href" :class="{ 'is-current': tab.href === current }" :aria-current="tab.href === current ? 'page' : undefined">{{ tab.label }}</BaseLink>
  </nav>
</template>

<style scoped>
.auth-tabs {
  display: flex;
  gap: 48px;
  margin-bottom: 32px;
  font-size: 23px;
  line-height: 34px;
}

.auth-tabs .is-current {
  font-weight: 800;
}

@media (max-width: 480px) {
  .auth-tabs {
    gap: 24px;
    font-size: 20px;
  }
}
</style>
