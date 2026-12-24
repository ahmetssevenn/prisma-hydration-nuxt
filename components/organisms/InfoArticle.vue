<script setup lang="ts">
/**
 * ORGANİZMA: bilgilendirme sayfalarının ortak düzeni.
 * legal: tam genişlikte sözleşme metni, about: ortalanmış başlık ve dar metin, form: ince başlık ve dar sütun.
 */
import type { InfoSection } from '~/types'

withDefaults(defineProps<{ title: string; intro?: string; sections?: InfoSection[]; variant?: 'legal' | 'about' | 'form' }>(), { variant: 'legal', intro: '', sections: () => [] })
</script>

<template>
  <article class="container info" :class="`info--${variant}`">
    <h1>{{ title }}</h1>
    <p v-if="intro" class="info__intro">{{ intro }}</p>
    <slot />
    <section v-for="(section, i) in sections" :key="section.heading">
      <h2>{{ variant === 'legal' ? `Madde – ${i + 1} ${section.heading}` : section.heading }}</h2>
      <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
    </section>
  </article>
</template>

<style scoped>
.info {
  min-height: 40vh;
  margin-bottom: 48px;
  padding: 32px 16px 0;
  font-size: 14px;
  line-height: 18px;
  color: #000;
}

.info h2 {
  margin-top: 20px;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}

.info--legal h1 {
  margin-bottom: 32px;
  font-size: 31px;
  font-weight: 800;
  line-height: 40px;
  text-transform: uppercase;
}

.info--legal h2 {
  text-transform: uppercase;
}

.info--legal p {
  text-align: justify;
}

.info--about,
.info--form {
  width: 100%;
}

.info--about {
  max-width: 1034px;
  line-height: 30px;
}

.info--about h1 {
  margin-bottom: 24px;
  font-size: 25px;
  font-weight: 800;
  line-height: 38px;
  text-align: center;
}

.info--about h2 {
  font-size: 15px;
}

.info--form {
  max-width: 774px;
}

.info--form h1 {
  margin-bottom: 20px;
  font-size: 30px;
  font-weight: 300;
  line-height: 45px;
  letter-spacing: 0.04em;
  text-align: center;
}

.info__intro {
  max-width: 700px;
  margin: 0 auto 32px;
  font-size: 16px;
  font-weight: 300;
  line-height: 24px;
  text-align: center;
}

@media (max-width: 650px) {
  .info--legal h1 {
    font-size: 22px;
    line-height: 30px;
  }
}
</style>
