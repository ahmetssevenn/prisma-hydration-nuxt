<script setup lang="ts">
/** ORGANİZMA: tablet ve mobilde soldan açılan menü. */
import { ACCOUNT_LINKS, NAV_LINKS } from '~/utils/siteContent'

const emit = defineEmits<{ close: [] }>()
const { isLoggedIn, logout } = useAuth()
const expanded = ref('')
const accountLinks = computed(() => (isLoggedIn.value ? ACCOUNT_LINKS : [{ label: 'Giriş Yap', href: '/giris' }, { label: 'Kayıt Ol', href: '/kayit' }]))
const toggle = (label: string) => (expanded.value = expanded.value === label ? '' : label)
</script>

<template>
  <DialogShell title="Menü" side="left" :width="380" @close="emit('close')">
    <ul>
      <li v-for="link in NAV_LINKS" :key="link.label" class="mobile-menu__item">
        <div class="mobile-menu__row">
          <BaseLink :to="link.href" class="mobile-menu__link" @click="emit('close')">{{ link.label }}</BaseLink>
          <button v-if="link.children" type="button" class="mobile-menu__expand" :aria-expanded="expanded === link.label" :aria-label="`${link.label} alt menüsü`" @click="toggle(link.label)">
            <BaseIcon :name="expanded === link.label ? 'chevron-up' : 'chevron-down'" :size="22" />
          </button>
        </div>
        <ul v-if="link.children && expanded === link.label" class="mobile-menu__sub">
          <li v-for="child in link.children" :key="child.href"><BaseLink :to="child.href" class="mobile-menu__sub-link" @click="emit('close')">{{ child.label }}</BaseLink></li>
        </ul>
      </li>
      <li v-for="link in accountLinks" :key="link.href" class="mobile-menu__item"><BaseLink :to="link.href" class="mobile-menu__link" @click="emit('close')">{{ link.label }}</BaseLink></li>
      <li v-if="isLoggedIn" class="mobile-menu__item"><button type="button" class="mobile-menu__link" @click="logout">Çıkış Yap</button></li>
    </ul>
  </DialogShell>
</template>

<style scoped>
.mobile-menu__item {
  border-bottom: 1px solid var(--color-border);
}

.mobile-menu__row {
  display: flex;
}

.mobile-menu__link {
  display: block;
  flex: 1;
  padding: 14px 0;
  font-weight: 500;
  color: var(--color-nav);
}

.mobile-menu__expand {
  display: flex;
  align-items: center;
  padding: 0 12px;
}

.mobile-menu__sub {
  padding: 0 0 12px 12px;
}

.mobile-menu__sub-link {
  display: block;
  padding: 6px 0;
  font-size: 14px;
  color: var(--color-nav);
}
</style>
