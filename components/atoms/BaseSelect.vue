<script setup lang="ts">
/** ATOM: açılır seçim kutusu. */
import type { SelectOption } from '~/types'

const model = defineModel<string>({ required: true })
defineProps<{ options: SelectOption[] }>()
</script>

<template>
  <select v-model="model" class="base-select">
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
  </select>
</template>

<style scoped>
.base-select {
  display: block;
  width: 100%;
  height: 52px;
  padding: 12px 44px 12px 12px;
  font-size: 16px;
  line-height: 24px;
  color: #000;
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z'/%3E%3C/svg%3E") no-repeat right 12px center / 25px;
  border: 1px solid #dfe2e6;
  border-radius: 0;
  outline: none;
  appearance: none;
  cursor: pointer;
}

.base-select:focus {
  border-color: #000;
}
</style>
