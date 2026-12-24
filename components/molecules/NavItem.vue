<script setup lang="ts">
/** MOLEKÜL: menü öğesi; alt bağlantıları varsa açılır menü gösterir. Atomlar: NavLink, BaseLink, BaseIcon. */
import type { NavigationLink } from '~/types'

defineProps<{ link: NavigationLink }>()
const isOpen = ref(false)
</script>

<template>
  <li class="nav-item" @mouseenter="isOpen = true" @mouseleave="isOpen = false" @focusin="isOpen = true" @focusout="isOpen = false" @keydown.esc="isOpen = false">
    <NavLink :to="link.href">
      {{ link.label }}
      <BaseIcon v-if="link.children" name="chevron-down" :size="18" class="nav-item__chevron" />
    </NavLink>
    <div v-if="link.children" class="nav-item__dropdown" :class="{ 'is-open': isOpen }">
      <BaseLink v-for="child in link.children" :key="child.href" :to="child.href" class="nav-item__sub-link" @click="isOpen = false">{{ child.label }}</BaseLink>
    </div>
  </li>
</template>

<style scoped>
.nav-item {
  position: relative;
  padding: 0 15px;
}

.nav-item__chevron {
  margin-left: 5px;
}

.nav-item__dropdown {
  position: absolute;
  top: 40px;
  left: 15px;
  z-index: 999;
  display: flex;
  flex-direction: column;
  min-width: 160px;
  height: 0;
  margin-top: -20px;
  padding: 16px;
  overflow: hidden;
  visibility: hidden;
  opacity: 0;
  background: #fff;
  border-top: 0 solid #eee;
  transition: all 0.3s;
}

.nav-item__dropdown.is-open {
  height: auto;
  margin-top: 0;
  overflow: visible;
  visibility: visible;
  opacity: 1;
  border-top: 1px solid #eee;
  box-shadow: 1px 1px 3px 0 #dcdcdc;
}

.nav-item__sub-link {
  display: flex;
  min-width: 130px;
  font-size: 14px;
  font-weight: 400;
  line-height: 19px;
  color: var(--color-nav);
  white-space: nowrap;
}

.nav-item__sub-link:not(:last-child) {
  padding-bottom: 8px;
}

.nav-item__sub-link:hover {
  color: var(--color-primary);
}
</style>
