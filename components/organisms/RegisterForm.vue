<script setup lang="ts">
/** ORGANİZMA: kayıt formu. */
import { email, password, required } from '~/utils/validators'

const emit = defineEmits<{ success: [] }>()
const { register } = useAuth()

const marketingConsent = ref(false)
const accepted = ref(false)
const acceptError = ref('')
const { values, errors, submitting, formError, validateField, submit } = useFormValidation(
  { firstName: '', lastName: '', email: '', password: '' },
  { firstName: [required('Ad')], lastName: [required('Soyad')], email: [required('Email'), email], password: [password] },
)

function onSubmit() {
  acceptError.value = accepted.value ? '' : 'Devam etmek için Üyelik Sözleşmesi ve KVKK metnini onaylayın.'
  return submit(async (form) => {
    if (!accepted.value) return
    await register({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      marketingConsent: marketingConsent.value,
    })
    emit('success')
  })
}
</script>

<template>
  <form class="stack-form" novalidate @submit.prevent="onSubmit">
    <FormField v-model="values.firstName" label="Ad" autocomplete="given-name" :error="errors.firstName" @blur="validateField('firstName')" />
    <FormField v-model="values.lastName" label="Soyad" autocomplete="family-name" :error="errors.lastName" @blur="validateField('lastName')" />
    <FormField v-model="values.email" label="Email" type="email" autocomplete="email" :error="errors.email" @blur="validateField('email')" />
    <FormField v-model="values.password" label="Şifre" type="password" autocomplete="new-password" hint="En az 8 karakter, harf ve rakam" :error="errors.password" @blur="validateField('password')" />
    <BaseCheckbox v-model="marketingConsent">
      Kampanya duyuruları için <BaseLink to="/ticari-elektronik-ileti-onayi" class="register-form__link">Ticari Elektronik İleti Onayı</BaseLink> metnini kabul ediyorum.
    </BaseCheckbox>
    <div>
      <BaseCheckbox v-model="accepted">
        <BaseLink to="/uyelik-sozlesmesi" class="register-form__link">Üyelik Sözleşmesi</BaseLink> ve
        <BaseLink to="/kvkk-aydinlatma-metni" class="register-form__link">KVKK Aydınlatma Metni</BaseLink> içeriğini okudum, kabul ediyorum.
      </BaseCheckbox>
      <p v-if="acceptError && !accepted" class="form-error" role="alert">{{ acceptError }}</p>
    </div>
    <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
    <BaseButton type="submit" variant="black" size="lg" block :loading="submitting">Hesap Oluştur</BaseButton>
  </form>
</template>

<style scoped>
.register-form__link {
  font-weight: 700;
  color: #000;
  text-decoration: underline;
}
</style>
