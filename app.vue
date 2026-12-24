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
