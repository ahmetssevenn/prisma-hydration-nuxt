<script setup lang="ts">
/** ATOM: etiketli onay kutusu. */
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label class="base-checkbox">
    <input v-model="model" type="checkbox" />
    <span><slot /></span>
  </label>
</template>

<style scoped>
.base-checkbox {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  line-height: 18px;
  cursor: pointer;
}

.base-checkbox input {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-top: 1px;
  accent-color: #000;
}
</style>
