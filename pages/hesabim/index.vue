<script setup lang="ts">
/** SAYFA: profil bilgileri. */
import { phone, required } from '~/utils/validators'

useHead({ title: 'Profilim' })
const { user, profile, updateProfile } = useAuth()
const toast = useToast()
const { values, errors, submitting, formError, validateField, submit, reset } = useFormValidation(
  { firstName: '', lastName: '', phone: '' },
  { firstName: [required('Ad')], lastName: [required('Soyad')], phone: [required('Telefon'), phone] },
)
watch(profile, (value) => value && reset({ firstName: value.firstName, lastName: value.lastName, phone: value.phone }), { immediate: true })

const onSubmit = () =>
  submit(async (form) => {
    await updateProfile(form)
    toast.success('Profiliniz güncellendi.')
  })
</script>

<template>
  <section class="profile">
    <h1 class="page-title">Profilim</h1>
    <p class="profile__email">E-posta: {{ user?.email }}</p>
    <form class="stack-form" novalidate @submit.prevent="onSubmit">
      <div class="form-row">
        <FormField v-model="values.firstName" label="Ad" autocomplete="given-name" :error="errors.firstName" @blur="validateField('firstName')" />
        <FormField v-model="values.lastName" label="Soyad" autocomplete="family-name" :error="errors.lastName" @blur="validateField('lastName')" />
      </div>
      <FormField v-model="values.phone" label="Telefon" type="tel" autocomplete="tel" :error="errors.phone" @blur="validateField('phone')" />
      <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
      <BaseButton type="submit" variant="black" size="lg" :loading="submitting">Kaydet</BaseButton>
    </form>
  </section>
</template>

<style scoped>
.profile {
  max-width: 560px;
}

.profile__email {
  margin-bottom: 16px;
  font-size: 14px;
}
</style>
