<script setup lang="ts">
/**
 * MOLEKÜL: modal ve çekmecelerin ortak kabuğu. Atom: BaseIcon.
 * Odak tuzağı, Esc ve kaydırma kilidi useDialog içindedir. Açılıp kapanma üst bileşendeki v-if ile olur.
 */
withDefaults(defineProps<{ title: string; side?: 'center' | 'left' | 'right'; width?: number }>(), { side: 'center', width: 480 })
const emit = defineEmits<{ close: [] }>()

const panel = ref<HTMLElement | null>(null)
const titleId = useId()
useDialog(panel, () => emit('close'))
</script>

<template>
  <div class="dialog" :class="`dialog--${side}`">
    <div class="dialog__overlay" @click="emit('close')" />
    <section ref="panel" class="dialog__panel" role="dialog" aria-modal="true" :aria-labelledby="titleId" tabindex="-1" :style="{ '--dialog-width': `${width}px` }">
      <header class="dialog__head">
        <h2 :id="titleId">{{ title }}</h2>
        <button type="button" aria-label="Kapat" @click="emit('close')"><BaseIcon name="close" :size="22" /></button>
      </header>
      <div class="dialog__body"><slot /></div>
      <footer v-if="$slots.footer" class="dialog__footer"><slot name="footer" /></footer>
    </section>
  </div>
</template>

<style scoped>
.dialog {
  position: fixed;
  inset: 0;
  z-index: var(--z-drawer);
  display: flex;
}

.dialog--center {
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.dialog--right {
  justify-content: flex-end;
}

.dialog__overlay {
  position: absolute;
  inset: 0;
  background-color: var(--color-overlay);
}

.dialog__panel {
  position: relative;
  display: flex;
  flex-direction: column;
  width: var(--dialog-width);
  max-width: 100%;
  background-color: #fff;
  outline: none;
  transition: transform 0.3s ease;
}

.dialog--center .dialog__panel {
  max-height: 100%;
}

.dialog--left .dialog__panel {
  max-width: 85%;
}

.dialog__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid var(--color-border);
}

.dialog__head h2 {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.dialog__head button {
  display: flex;
  padding: 4px;
}

.dialog__body {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
}

.dialog__footer {
  padding: 16px;
  border-top: 1px solid var(--color-border);
}

/* Geçiş adı OverlayHost içindeki <Transition name="dialog"> ile eşleşir */
.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.3s;
}

.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}

.dialog--right.dialog-enter-from .dialog__panel,
.dialog--right.dialog-leave-to .dialog__panel {
  transform: translateX(100%);
}

.dialog--left.dialog-enter-from .dialog__panel,
.dialog--left.dialog-leave-to .dialog__panel {
  transform: translateX(-100%);
}
</style>
