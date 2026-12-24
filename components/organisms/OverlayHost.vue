<script setup lang="ts">
/** ORGANİZMA: ui store'undaki aktif pencereyi gösterir; app.vue içinde bir kez bulunur. */
const ui = useUiStore()
const route = useRoute()
watch(() => route.path, () => ui.close())
</script>

<template>
  <div>
    <Transition name="dialog">
      <MiniCart v-if="ui.panel === 'cart'" @close="ui.close()" />
      <MobileMenu v-else-if="ui.panel === 'menu'" @close="ui.close()" />
      <SearchOverlay v-else-if="ui.panel === 'search'" @close="ui.close()" />
      <AddressDialog v-else-if="ui.panel === 'address'" @close="ui.close()" />
      <QuickViewDialog v-else-if="ui.panel === 'quick-view' && ui.quickViewProduct" :product="ui.quickViewProduct" @close="ui.close()" />
      <DialogShell v-else-if="ui.panel === 'login'" title="Giriş Yap" :width="420" @close="ui.close()"><LoginForm @success="ui.close()" /></DialogShell>
    </Transition>
    <ToastStack />
  </div>
</template>
