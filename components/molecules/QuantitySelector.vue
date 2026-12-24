<script setup lang="ts">
/** MOLEKÜL: adet artırma/azaltma. Atom: BaseIcon. */
const model = defineModel<number>({ required: true })
withDefaults(defineProps<{ max?: number; disabled?: boolean }>(), { max: 20 })
</script>

<template>
  <div class="quantity" role="group" aria-label="Adet">
    <button type="button" aria-label="Azalt" :disabled="disabled || model <= 1" @click="model--"><BaseIcon name="minus" :size="16" /></button>
    <span aria-live="polite">{{ model }}</span>
    <button type="button" aria-label="Artır" :disabled="disabled || model >= max" @click="model++"><BaseIcon name="plus" :size="16" /></button>
  </div>
</template>

<style scoped>
.quantity {
  display: inline-flex;
  align-items: center;
  border: 1px solid #dfe2e6;
}

.quantity button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
}

.quantity button:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.quantity span {
  min-width: 28px;
  font-size: 14px;
  font-weight: 500;
  text-align: center;
}
</style>
