<script setup lang="ts">
useHead({ titleTemplate: (title) => (title ? `${title} | PRISMA` : 'PRISMA') })
</script>

<template>
  <div>
    <NuxtLoadingIndicator color="#000" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <ClientOnly>
      <OverlayHost />
      <CookieBar />
    </ClientOnly>
  </div>
</template>
