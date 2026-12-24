<script setup lang="ts">
/** ORGANİZMA: ekranın köşesindeki bildirimler. */
const ui = useUiStore()
</script>

<template>
  <TransitionGroup name="toast" tag="div" class="toast-stack" role="status" aria-live="polite">
    <ToastItem v-for="toast in ui.toasts" :key="toast.id" :toast="toast" @close="ui.removeToast(toast.id)" />
  </TransitionGroup>
</template>

<style scoped>
.toast-stack {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: calc(var(--z-drawer) + 10);
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: calc(100vw - 40px);
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
