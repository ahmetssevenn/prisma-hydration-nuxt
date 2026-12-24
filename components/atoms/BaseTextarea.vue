<script setup lang="ts">
/** ATOM: çok satırlı metin kutusu. */
const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ rows?: number; invalid?: boolean }>(), { rows: 4 })
</script>

<template>
  <textarea v-model="model" class="base-textarea" :class="{ 'is-invalid': invalid }" :rows="rows" :aria-invalid="invalid || undefined" />
</template>

<style scoped>
.base-textarea {
  display: block;
  width: 100%;
  padding: 12px;
  font-size: 14px;
  color: #232323;
  border: 1px solid #dfe2e6;
  outline: none;
  resize: vertical;
}

.base-textarea:focus {
  border-color: #000;
}

.base-textarea.is-invalid {
  border-color: var(--color-danger);
}
</style>
