<script setup lang="ts">
/** ORGANİZMA: duyuru şeridi, menü, logo ve kullanıcı düğmeleri. Kaydırınca üstte kalır. */
import { NAV_LINKS } from '~/utils/siteContent'

const ui = useUiStore()
const cart = useCartStore()
const auth = useAuthStore()

/** Üyeyi hesabına götürür, misafire giriş penceresini açar */
async function openAccount(path: string) {
  await auth.init()
  if (auth.isLoggedIn) await navigateTo(path)
  else ui.open('login')
}
</script>

<template>
  <div class="site-header">
    <AnnouncementBar />
    <header class="site-header__bar">
      <div class="container site-header__inner">
        <button type="button" class="site-header__menu" aria-label="Menü" @click="ui.open('menu')"><BaseIcon name="menu" :size="23" color="#000" /></button>
        <div class="site-header__logo"><BaseLogo /></div>
        <nav class="site-header__nav" aria-label="Ana menü">
          <ul>
            <NavItem v-for="link in NAV_LINKS" :key="link.label" :link="link" />
          </ul>
        </nav>
        <div class="site-header__actions">
          <HeaderActions
            :cart-count="cart.count"
            @search="ui.open('search')"
            @account="openAccount('/hesabim')"
            @favorites="openAccount('/hesabim/favoriler')"
            @cart="ui.open('cart')"
          />
        </div>
      </div>
    </header>
  </div>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
}

.site-header__bar {
  padding: 0 20px;
  background-color: #fff;
  box-shadow: var(--header-shadow);
}

.site-header__inner {
  position: relative;
  display: flex;
  align-items: center;
  height: var(--header-height);
}

.site-header__menu {
  display: none;
  width: 40px;
  padding: 0;
}

.site-header__logo {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.site-header__nav {
  flex: 0.8;
}

.site-header__nav ul {
  display: flex;
}

.site-header__actions {
  display: flex;
  flex: 1;
  justify-content: flex-end;
}

/* Tablet ve mobil (≤1100px): menü linkleri gizlenir, hamburger görünür.
   Header 60px yüksekliğinde; 80px'lik iç kap dikeyde ortalanır, logo 100px'e küçülür
   (orijinalde: header{height:60px!important} — 651–1100px ve mobil) */
@media (max-width: 1100px) {
  .site-header__nav {
    display: none;
  }

  .site-header__menu {
    display: flex;
  }

  .site-header__bar {
    display: flex;
    align-items: center;
    height: 60px;
  }

  .site-header__inner {
    flex-shrink: 0;
  }

  .site-header__logo :deep(.base-logo) {
    width: 100px !important;
    height: 57.14px !important;
  }
}
</style>
