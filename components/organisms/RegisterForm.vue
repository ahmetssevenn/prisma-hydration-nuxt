<script setup lang="ts">
/** ORGANİZMA: kayıt formu. */
import { email, password, phone, required } from '~/utils/validators'

const emit = defineEmits<{ success: [] }>()
const { register } = useAuth()

const accepted = ref(false)
const acceptError = ref('')
const { values, errors, submitting, formError, validateField, submit } = useFormValidation(
  { firstName: '', lastName: '', phone: '', email: '', password: '', passwordRepeat: '' },
  {
    firstName: [required('Ad')],
    lastName: [required('Soyad')],
    phone: [required('Telefon'), phone],
    email: [required('E-posta'), email],
    password: [password],
    passwordRepeat: [(value: string): string | null => (value === values.value.password ? null : 'Şifreler aynı değil.')],
  },
)

function onSubmit() {
  acceptError.value = accepted.value ? '' : 'Devam etmek için koşulları kabul edin.'
  return submit(async (form) => {
    if (!accepted.value) return
    await register({ firstName: form.firstName.trim(), lastName: form.lastName.trim(), phone: form.phone, email: form.email.trim().toLowerCase(), password: form.password })
    emit('success')
  })
}
</script>

<template>
  <form class="stack-form" novalidate @submit.prevent="onSubmit">
    <div class="form-row">
      <FormField v-model="values.firstName" label="Ad" autocomplete="given-name" :error="errors.firstName" @blur="validateField('firstName')" />
      <FormField v-model="values.lastName" label="Soyad" autocomplete="family-name" :error="errors.lastName" @blur="validateField('lastName')" />
    </div>
    <FormField v-model="values.phone" label="Telefon" type="tel" autocomplete="tel" placeholder="05XX XXX XX XX" :error="errors.phone" @blur="validateField('phone')" />
    <FormField v-model="values.email" label="E-posta" type="email" autocomplete="email" :error="errors.email" @blur="validateField('email')" />
    <FormField v-model="values.password" label="Şifre" type="password" autocomplete="new-password" hint="En az 8 karakter, harf ve rakam" :error="errors.password" @blur="validateField('password')" />
    <FormField v-model="values.passwordRepeat" label="Şifre (tekrar)" type="password" autocomplete="new-password" :error="errors.passwordRepeat" @blur="validateField('passwordRepeat')" />
    <div>
      <BaseCheckbox v-model="accepted">Kullanım koşullarını ve gizlilik politikasını okudum, kabul ediyorum.</BaseCheckbox>
      <p v-if="acceptError && !accepted" class="form-error" role="alert">{{ acceptError }}</p>
    </div>
    <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
    <BaseButton type="submit" variant="black" size="lg" block :loading="submitting">Kayıt Ol</BaseButton>
    <p class="stack-form__links"><BaseLink to="/giris">Zaten hesabım var</BaseLink></p>
  </form>
</template>
