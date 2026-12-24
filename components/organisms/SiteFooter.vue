<script setup lang="ts">
/** ORGANİZMA: bağlantı grupları, bülten ve telif satırı. */
import { FOOTER_GROUPS, SOCIAL_LINKS } from '~/utils/siteContent'

const toast = useToast()
const onSubscribe = () => toast.success('Başarıyla abone oldunuz (simülasyon).')
</script>

<template>
  <footer class="site-footer">
    <div class="container site-footer__main">
      <div class="site-footer__logo"><BaseLogo tone="light" :width="88" /></div>
      <div class="site-footer__grid site-footer__desktop">
        <div class="site-footer__groups"><FooterLinkGroup v-for="group in FOOTER_GROUPS" :key="group.title" :group="group" /></div>
        <div class="site-footer__subscribe"><NewsletterForm @subscribe="onSubscribe" /></div>
      </div>
      <div class="site-footer__mobile">
        <FooterLinkGroup v-for="group in FOOTER_GROUPS" :key="group.title" :group="group" collapsible />
        <div class="site-footer__mobile-subscribe"><NewsletterForm @subscribe="onSubscribe" /></div>
      </div>
    </div>
    <div class="container site-footer__bottom">
      <SocialLinks :links="SOCIAL_LINKS" />
      <p class="site-footer__payments">Kredi kartı ve banka kartı ile ödeme (simülasyon)</p>
    </div>
    <div class="site-footer__copyright">
      <div class="container site-footer__copyright-inner">Eğitim amaçlı dönem projesidir; gerçek satış yapılmaz. PRISMA kurgusal bir markadır.</div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: var(--color-footer-bg);
  color: #fff;
}

.site-footer__main {
  min-height: 200px;
  margin-bottom: 32px;
  padding: 15px 16px 8px;
}

.site-footer__logo {
  display: flex;
  margin-bottom: 20px;
}

.site-footer__grid {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
}

.site-footer__groups {
  display: grid;
  grid-column: span 6 / span 6;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.site-footer__subscribe {
  grid-column: span 2 / span 2;
  padding: 10px 0 10px 16px;
}

.site-footer__mobile {
  display: none;
}

.site-footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 20px;
  padding: 0 16px;
}

.site-footer__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.site-footer__badges img {
  width: 36px;
  height: 24px;
  object-fit: contain;
}

.site-footer__copyright {
  margin-top: 30px;
  padding: 20px 0;
  font-size: 13px;
  line-height: 19.5px;
  color: #fff;
  background-color: var(--color-copyright-bg);
}

.site-footer__copyright-inner {
  display: flex;
  padding: 0 16px;
}

@media (max-width: 650px) {
  .site-footer__desktop {
    display: none;
  }

  .site-footer__mobile {
    display: grid;
  }

  .site-footer__mobile-subscribe {
    padding-top: 16px;
    border-top: 1px solid #333;
  }

  .site-footer__copyright {
    padding: 15px 0;
  }
}

.site-footer__payments {
  font-size: 13px;
}
</style>
