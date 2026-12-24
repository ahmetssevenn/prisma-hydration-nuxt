<script setup lang="ts">
/** SAYFA: iletişim (SSG). Form tarayıcıda çalışır. */
usePageSeo({ title: 'Bize Ulaşın', description: 'Soru ve önerileriniz için iletişim formu.' })
</script>

<template>
  <InfoArticle title="Bize Ulaşın" variant="form" intro="Soru ve önerileriniz için formu doldurun. Bu bir ders projesi olduğundan mesajlar gönderilmez.">
    <ContactForm />
  </InfoArticle>
</template>
