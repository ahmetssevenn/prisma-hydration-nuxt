<script setup lang="ts">
/** MOLEKÜL: etiket, giriş kutusu ve hata mesajı. Atomlar: BaseInput, BaseTextarea, BaseIcon. */
defineOptions({ inheritAttrs: false })
const model = defineModel<string>({ required: true })
withDefaults(
  defineProps<{ label: string; error?: string; hint?: string; type?: 'text' | 'email' | 'password' | 'tel'; multiline?: boolean; optional?: boolean }>(),
  { error: '', hint: '', type: 'text' },
)
const id = useId()
const revealed = ref(false)
</script>

<template>
  <div class="form-field">
    <label :for="id"><span v-if="!optional" class="form-field__star" aria-hidden="true">* </span>{{ label }}</label>
    <BaseTextarea v-if="multiline" :id="id" v-model="model" v-bind="$attrs" :invalid="!!error" :aria-describedby="error || hint ? `${id}-note` : undefined" />
    <div v-else class="form-field__control">
      <BaseInput
        :id="id"
        v-model="model"
        v-bind="$attrs"
        :type="revealed ? 'text' : type"
        :invalid="!!error"
        :aria-required="!optional || undefined"
        :aria-describedby="error || hint ? `${id}-note` : undefined"
      />
      <button v-if="type === 'password'" type="button" class="form-field__eye" :aria-pressed="revealed" aria-label="Şifreyi göster" @click="revealed = !revealed">
        <BaseIcon name="eye" :size="18" />
      </button>
    </div>
    <p v-if="error || hint" :id="`${id}-note`" class="form-field__note" :class="{ 'is-error': error }">{{ error || hint }}</p>
  </div>
</template>

<style scoped>
.form-field label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.form-field__star {
  color: var(--color-danger);
}

.form-field__control {
  position: relative;
}

.form-field__eye {
  position: absolute;
  top: 6px;
  right: 0;
  display: flex;
  padding: 0;
  color: #9d9d9d;
}

.form-field__eye[aria-pressed='true'] {
  color: #000;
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
