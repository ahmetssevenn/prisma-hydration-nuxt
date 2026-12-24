<script setup lang="ts">
/** ATOM: seçilebilir satır (adres, kargo). İçeriği slot ile verilir. */
const model = defineModel<string>({ required: true })
defineProps<{ value: string; name: string }>()
</script>

<template>
  <label class="base-radio" :class="{ 'is-selected': model === value }">
    <input v-model="model" type="radio" :name="name" :value="value" />
    <span class="base-radio__body"><slot /></span>
  </label>
</template>

<style scoped>
.base-radio {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border: 1px solid #dfe2e6;
  cursor: pointer;
}

.base-radio.is-selected {
  border-color: #000;
}

.base-radio input {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-top: 2px;
  accent-color: #000;
}

.base-radio__body {
  flex: 1;
  min-width: 0;
}
</style>
