<script setup lang="ts">
/** SAYFA: hesap alanının üst rotası (CSR). Alt sayfalar iç içe rotadır. */
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore()
const toast = useToast()
onMounted(() => {
  if (auth.user && !auth.profile) auth.loadProfile(auth.user.uid).catch(() => toast.error('Profil yüklenemedi.'))
})
</script>

<template>
  <div><NuxtPage /></div>
</template>
