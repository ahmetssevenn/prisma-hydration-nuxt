<script setup lang="ts">
/** MOLEKÜL: tek bildirim. Atom: BaseIcon. */
import type { ToastMessage } from '~/types'

defineProps<{ toast: ToastMessage }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <div class="toast" :class="`toast--${toast.kind}`">
    <span>{{ toast.text }}</span>
    <button type="button" aria-label="Bildirimi kapat" @click="$emit('close')"><BaseIcon name="close" :size="16" /></button>
  </div>
</template>

<style scoped>
.toast {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-width: 250px;
  padding: 12px;
  font-size: 14px;
  font-weight: 500;
  border-radius: 6px;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.15);
}

.toast button {
  display: flex;
}

.toast--success {
  color: #155724;
  background-color: #d4edda;
}

.toast--error {
  color: #842029;
  background-color: #f8d7da;
}

.toast--info {
  color: #fff;
  background-color: #232323;
}
</style>
