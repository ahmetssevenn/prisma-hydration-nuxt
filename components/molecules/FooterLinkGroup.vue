<script setup lang="ts">
/** MOLEKÜL: footer başlığı ve bağlantıları; `collapsible` ile mobil akordeon olur. Atomlar: BaseLink, BaseIcon. */
import type { LinkGroup } from '~/types'

defineProps<{ group: LinkGroup; collapsible?: boolean }>()
const isOpen = ref(false)
</script>

<template>
  <div class="footer-group" :class="{ 'footer-group--collapsible': collapsible }">
    <button v-if="collapsible" type="button" class="footer-group__toggle" :aria-expanded="isOpen" @click="isOpen = !isOpen">
      <span class="footer-group__title">{{ group.title }}</span>
      <BaseIcon :name="isOpen ? 'minus' : 'plus'" :size="18" color="#fff" />
    </button>
    <p v-else class="footer-group__title">{{ group.title }}</p>

    <ul v-show="!collapsible || isOpen" class="footer-group__links">
      <li v-for="link in group.links" :key="link.label">
        <BaseLink :to="link.href" class="footer-group__link">{{ link.label }}</BaseLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.footer-group__title {
  padding: 10px 0;
  font-size: 19px;
  font-weight: 600;
  line-height: 28.5px;
  color: #fff;
}

.footer-group__links li {
  margin-bottom: 10px;
}

/* Orijinaldeki gibi satır içi: iki satıra kayan linklerde satır aralığı li'nin 24px'i olur */
.footer-group__link {
  display: inline;
  font-size: 13px;
  line-height: 19.5px;
  color: #fff;
  transition: all 0.3s;
}

.footer-group__link:hover {
  margin-left: 2px;
}

/* Mobil akordeon */
.footer-group__toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  text-align: left;
}

.footer-group--collapsible .footer-group__title {
  font-size: 16px;
  line-height: 24px;
}

.footer-group--collapsible .footer-group__link {
  font-size: 12px;
}
</style>
