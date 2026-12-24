<script setup lang="ts">
/** ORGANİZMA: iletişim formu. Mesaj gönderimi simüle edilir. */
import { email, minLength, phone, required } from '~/utils/validators'

const toast = useToast()
const accepted = ref(false)
const acceptError = ref('')
const { values, errors, submitting, validateField, submit, reset } = useFormValidation(
  { firstName: '', lastName: '', email: '', phone: '', message: '' },
  {
    firstName: [required('Ad')],
    lastName: [required('Soyad')],
    email: [required('Email'), email],
    phone: [(value) => (value.trim() ? phone(value) : null)],
    message: [required('Mesaj'), minLength('Mesaj', 10)],
  },
)

function onSubmit() {
  acceptError.value = accepted.value ? '' : 'Göndermek için aydınlatma metnini onaylayın.'
  return submit(() => {
    if (!accepted.value) return
    toast.success('Mesajınız alındı (simülasyon, gönderilmedi).')
    reset()
    accepted.value = false
  })
}
</script>

<template>
  <form class="stack-form" novalidate @submit.prevent="onSubmit">
    <div class="form-row">
      <FormField v-model="values.firstName" label="Ad" autocomplete="given-name" :error="errors.firstName" @blur="validateField('firstName')" />
      <FormField v-model="values.lastName" label="Soyad" autocomplete="family-name" :error="errors.lastName" @blur="validateField('lastName')" />
      <FormField v-model="values.email" label="Email" type="email" autocomplete="email" :error="errors.email" @blur="validateField('email')" />
      <FormField v-model="values.phone" label="Telefon" type="tel" optional autocomplete="tel" placeholder="05XX XXX XX XX" :error="errors.phone" @blur="validateField('phone')" />
    </div>
    <FormField v-model="values.message" label="Mesaj" multiline :error="errors.message" @blur="validateField('message')" />
    <div>
      <BaseCheckbox v-model="accepted">Kişisel verilerin korunması metnini <BaseLink to="/kvkk-aydinlatma-metni" class="contact-form__link">okudum, onaylıyorum</BaseLink></BaseCheckbox>
      <p v-if="acceptError && !accepted" class="form-error" role="alert">{{ acceptError }}</p>
    </div>
    <BaseButton type="submit" variant="black" size="lg" block :loading="submitting">GÖNDER</BaseButton>
  </form>
</template>

<style scoped>
.contact-form__link {
  color: #004fa8;
  text-decoration: underline;
}
</style>
