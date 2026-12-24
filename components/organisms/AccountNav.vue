<script setup lang="ts">
/** ORGANİZMA: hesap alanının yan menüsü. */
import { ACCOUNT_LINKS } from '~/utils/siteContent'

const route = useRoute()
const { profile, user, logout } = useAuth()
const isActive = (href: string) => (href === '/hesabim' ? route.path === href : route.path.startsWith(href))
</script>

<template>
  <nav class="account-nav" aria-label="Hesap menüsü">
    <p class="account-nav__user">{{ profile ? `${profile.firstName} ${profile.lastName}` : user?.email }}</p>
    <ul>
      <li v-for="link in ACCOUNT_LINKS" :key="link.href">
        <BaseLink :to="link.href" :class="{ 'is-active': isActive(link.href) }"><BaseIcon :name="link.icon" :size="20" /> {{ link.label }}</BaseLink>
      </li>
      <li><button type="button" @click="logout"><BaseIcon name="chevron-right" :size="20" /> Çıkış Yap</button></li>
    </ul>
  </nav>
</template>

<style scoped>
.account-nav {
  background-color: #f7f7f7;
}

.account-nav__user {
  padding: 16px;
  font-weight: 700;
  overflow-wrap: anywhere;
  border-bottom: 1px solid #e5e5e5;
}

.account-nav a,
.account-nav button {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 14px 16px;
  font-size: 14px;
  white-space: nowrap;
}

.account-nav a:hover,
.account-nav button:hover {
  background-color: #ececec;
}

.account-nav a.is-active {
  color: #fff;
  background-color: #000;
}

@media (max-width: 900px) {
  .account-nav ul {
    display: flex;
    overflow-x: auto;
  }
}
</style>
