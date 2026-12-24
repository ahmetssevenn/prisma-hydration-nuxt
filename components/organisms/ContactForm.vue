<script setup lang="ts">
/** ORGANİZMA: iletişim formu. Mesaj gönderimi simüle edilir. */
import { email, minLength, required } from '~/utils/validators'

const toast = useToast()
const { values, errors, submitting, validateField, submit, reset } = useFormValidation(
  { name: '', email: '', message: '' },
  { name: [required('Ad soyad')], email: [required('E-posta'), email], message: [required('Mesaj'), minLength('Mesaj', 10)] },
)
const onSubmit = () =>
  submit(() => {
    toast.success('Mesajınız alındı (simülasyon, gönderilmedi).')
    reset()
  })
</script>

<template>
  <form class="stack-form" novalidate @submit.prevent="onSubmit">
    <FormField v-model="values.name" label="Ad soyad" autocomplete="name" :error="errors.name" @blur="validateField('name')" />
    <FormField v-model="values.email" label="E-posta" type="email" autocomplete="email" :error="errors.email" @blur="validateField('email')" />
    <FormField v-model="values.message" label="Mesajınız" multiline :error="errors.message" @blur="validateField('message')" />
    <BaseButton type="submit" variant="black" size="lg" :loading="submitting">Gönder</BaseButton>
  </form>
</template>
