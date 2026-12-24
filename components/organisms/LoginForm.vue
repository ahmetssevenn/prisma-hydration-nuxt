<script setup lang="ts">
/** ORGANİZMA: giriş formu. Giriş sayfası ve giriş penceresi paylaşır. */
import { email, required } from '~/utils/validators'
import { TEST_USER } from '~/utils/sampleUser'

const emit = defineEmits<{ success: [] }>()
const { login, isDemo } = useAuth()

const { values, errors, submitting, formError, validateField, submit, reset } = useFormValidation(
  { email: '', password: '' },
  { email: [required('Email'), email], password: [required('Şifre')] },
)
const onSubmit = () =>
  submit(async (form) => {
    await login(form.email.trim().toLowerCase(), form.password)
    emit('success')
  })
</script>

<template>
  <form class="stack-form" novalidate @submit.prevent="onSubmit">
    <FormField v-model="values.email" label="Email" type="email" autocomplete="email" data-autofocus :error="errors.email" @blur="validateField('email')" />
    <FormField v-model="values.password" label="Şifre" type="password" autocomplete="current-password" :error="errors.password" @blur="validateField('password')" />
    <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
    <BaseButton type="submit" variant="black" size="lg" block :loading="submitting">Üye Girişi</BaseButton>
    <div v-if="isDemo" class="form-note">
      Demo modu: Firebase yapılandırılmadığı için veriler yalnızca bu tarayıcıda saklanır.
      <button type="button" @click="reset({ ...TEST_USER })">Test kullanıcısını doldur</button>
    </div>
    <p class="stack-form__links">
      <BaseLink to="/sifre-sifirlama">Parolamı Unuttum</BaseLink>
      <BaseLink to="/kayit">Üye Ol</BaseLink>
    </p>
  </form>
</template>
