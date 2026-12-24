<script setup lang="ts">
/** ATOM: v-model destekli metin kutusu. id, autocomplete, inputmode gibi HTML özellikleri doğrudan aktarılır. */
const model = defineModel<string>({ default: '' })
withDefaults(
  defineProps<{
    variant?: 'form' | 'newsletter' | 'search' | 'underline'
    type?: 'text' | 'email' | 'password' | 'tel' | 'search' | 'number'
    invalid?: boolean
  }>(),
  { variant: 'form', type: 'text' },
)
</script>

<template>
  <input v-model="model" class="base-input" :class="[`base-input--${variant}`, { 'is-invalid': invalid }]" :type="type" :aria-invalid="invalid || undefined" />
</template>

<style scoped>
.base-input {
  display: flex;
  width: 100%;
  outline: none;
}

.base-input--newsletter {
  height: 47px;
  padding: 0 8px;
  font-size: 14px;
  line-height: 20px;
  color: #495057;
  background-color: #fff;
  border: 1px solid #fff;
  border-radius: 0;
}

.base-input--newsletter::placeholder {
  color: #afafaf;
  font-size: 16px;
}

.base-input--search {
  height: 40px;
  padding: 0 16px 0 44px;
  font-size: 14px;
  color: #333;
  background-color: #f5f5f5;
  border: 1px solid #e5e5e5;
  border-radius: 0;
}

.base-input--search::placeholder {
  color: #6b6b6b;
}

.base-input--underline {
  height: 36px;
  padding: 0 8px;
  font-size: 12px;
  border: 1px solid #ececec;
}

.base-input--underline::placeholder {
  color: #9d9d9d;
}

.base-input--form {
  height: 32px;
  padding: 0;
  font-size: 14px;
  color: #232323;
  background-color: transparent;
  border: 0;
  border-bottom: 1px solid #dfe2e6;
  border-radius: 0;
}

.base-input--form:focus {
  border-color: #000;
}

.base-input.is-invalid {
  border-color: var(--color-danger);
}
</style>
