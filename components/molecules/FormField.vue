<script setup lang="ts">
/** MOLEKÜL: etiket, giriş kutusu ve hata mesajı. Atomlar: BaseInput, BaseTextarea. */
defineOptions({ inheritAttrs: false })
const model = defineModel<string>({ required: true })
withDefaults(
  defineProps<{ label: string; error?: string; hint?: string; type?: 'text' | 'email' | 'password' | 'tel'; multiline?: boolean }>(),
  { error: '', hint: '', type: 'text' },
)
const id = useId()
</script>

<template>
  <div class="form-field">
    <label :for="id">{{ label }}</label>
    <BaseTextarea v-if="multiline" :id="id" v-model="model" v-bind="$attrs" :invalid="!!error" :aria-describedby="error || hint ? `${id}-note` : undefined" />
    <BaseInput v-else :id="id" v-model="model" v-bind="$attrs" :type="type" :invalid="!!error" :aria-describedby="error || hint ? `${id}-note` : undefined" />
    <p v-if="error || hint" :id="`${id}-note`" class="form-field__note" :class="{ 'is-error': error }">{{ error || hint }}</p>
  </div>
</template>

<style scoped>
.form-field label {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 500;
}

.form-field__note {
  margin-top: 4px;
  font-size: 12px;
  color: #6b6b6b;
}

.form-field__note.is-error {
  color: var(--color-danger);
}
</style>
