<script setup lang="ts">
/** MOLEKÜL: footer'daki bülten formu. Atomlar: BaseInput. E-posta hiçbir yere gönderilmez. */
import { email as emailRule } from '~/utils/validators'

const emit = defineEmits<{ subscribe: [email: string] }>()
const email = ref('')
const error = ref('')

function submit() {
  error.value = emailRule(email.value) ?? ''
  if (error.value) return
  emit('subscribe', email.value)
  email.value = ''
}
</script>

<template>
  <form class="newsletter" novalidate @submit.prevent="submit">
    <span class="newsletter__title">Abonelik</span>
    <span class="newsletter__desc">Bize Katıl</span>
    <div class="newsletter__row">
      <BaseInput v-model="email" variant="newsletter" type="email" placeholder="email adresiniz" aria-label="E-posta adresiniz" autocomplete="email" :invalid="!!error" />
      <button type="submit" class="newsletter__button">Abone Ol</button>
    </div>
    <p v-if="error" class="newsletter__error" role="alert">{{ error }}</p>
  </form>
</template>

<style scoped>
.newsletter {
  display: flex;
  flex-direction: column;
}

.newsletter__title {
  font-weight: 500;
}

.newsletter__desc {
  margin-top: 16px;
  font-size: 14px;
  line-height: 20px;
}

.newsletter__row {
  display: flex;
  margin-top: 32px;
}

.newsletter__button {
  flex-shrink: 0;
  height: 47px;
  margin-left: 8px;
  padding: 0 15px;
  font-size: 14px;
  color: #fff;
  background-color: #000;
  transition: background-color 0.3s;
}

.newsletter__button:hover {
  background-color: var(--color-hover);
}

.newsletter__error {
  margin-top: 8px;
  font-size: 12px;
  color: #ff9b9b;
}
</style>
