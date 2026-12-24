<script setup lang="ts">
/** SAYFA: iletişim (SSG). Form tarayıcıda çalışır. */
usePageSeo({ title: 'Bize Ulaşın', description: 'Soru ve önerileriniz için iletişim formu.' })
</script>

<template>
  <InfoArticle title="Bize Ulaşın" intro="Soru ve önerileriniz için formu doldurun. Bu bir ders projesi olduğundan mesajlar gönderilmez.">
    <div class="contact"><ContactForm /></div>
  </InfoArticle>
</template>

<style scoped>
.contact {
  max-width: 560px;
  margin-top: 24px;
}
</style>
