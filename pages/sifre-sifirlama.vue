<script setup lang="ts">
/** SAYFA: şifre sıfırlama bağlantısı isteme (CSR). */
import { email, required } from '~/utils/validators'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Şifre Sıfırlama' })
const { resetPassword } = useAuth()
const sent = ref(false)
const { values, errors, submitting, formError, validateField, submit } = useFormValidation({ email: '' }, { email: [required('E-posta'), email] })
const onSubmit = () =>
  submit(async (form) => {
    await resetPassword(form.email.trim().toLowerCase())
    sent.value = true
  })
</script>

<template>
  <section>
    <h1 class="page-title">Şifre Sıfırlama</h1>
    <p v-if="sent" class="form-note" role="status">Bu adresle bir hesap varsa şifre sıfırlama bağlantısı gönderildi.</p>
    <form v-else class="stack-form" novalidate @submit.prevent="onSubmit">
      <FormField v-model="values.email" label="E-posta" type="email" autocomplete="email" :error="errors.email" @blur="validateField('email')" />
      <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
      <BaseButton type="submit" variant="black" size="lg" block :loading="submitting">Bağlantı Gönder</BaseButton>
      <p class="stack-form__links"><BaseLink to="/giris">Girişe dön</BaseLink></p>
    </form>
  </section>
</template>
