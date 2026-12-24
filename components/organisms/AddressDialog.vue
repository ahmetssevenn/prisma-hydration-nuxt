<script setup lang="ts">
/** ORGANİZMA: adres ekleme ve düzenleme penceresi. */
import type { AddressInput } from '~/types'
import { minLength, phone, required, zipCode } from '~/utils/validators'

const emit = defineEmits<{ close: [] }>()
const ui = useUiStore()
const auth = useAuthStore()
const toast = useToast()
const { save } = useUserCollection('addresses')

const edited = ui.editedAddress
const initial: Record<keyof AddressInput, string> = {
  title: edited?.title ?? '',
  fullName: edited?.fullName ?? '',
  phone: edited?.phone ?? '',
  city: edited?.city ?? '',
  district: edited?.district ?? '',
  line: edited?.line ?? '',
  zip: edited?.zip ?? '',
}
const { values, errors, submitting, formError, validateField, submit } = useFormValidation(initial, {
  title: [required('Adres başlığı')],
  fullName: [required('Ad soyad')],
  phone: [required('Telefon'), phone],
  city: [required('İl')],
  district: [required('İlçe')],
  line: [required('Açık adres'), minLength('Açık adres', 10)],
  zip: [required('Posta kodu'), zipCode],
})

const onSubmit = () =>
  submit(async (form) => {
    if (!auth.user) return
    await save({ ...form, id: edited?.id ?? crypto.randomUUID(), uid: auth.user.uid })
    toast.success(edited ? 'Adres güncellendi.' : 'Adres eklendi.')
    emit('close')
  })
</script>

<template>
  <DialogShell :title="edited ? 'Adresi Düzenle' : 'Yeni Adres'" :width="560" @close="emit('close')">
    <form class="stack-form" novalidate @submit.prevent="onSubmit">
      <FormField v-model="values.title" label="Adres başlığı" placeholder="Ev, iş…" data-autofocus :error="errors.title" @blur="validateField('title')" />
      <div class="form-row">
        <FormField v-model="values.fullName" label="Ad soyad" autocomplete="name" :error="errors.fullName" @blur="validateField('fullName')" />
        <FormField v-model="values.phone" label="Telefon" type="tel" autocomplete="tel" placeholder="05XX XXX XX XX" :error="errors.phone" @blur="validateField('phone')" />
      </div>
      <div class="form-row">
        <FormField v-model="values.city" label="İl" autocomplete="address-level1" :error="errors.city" @blur="validateField('city')" />
        <FormField v-model="values.district" label="İlçe" autocomplete="address-level2" :error="errors.district" @blur="validateField('district')" />
      </div>
      <FormField v-model="values.line" label="Açık adres" multiline autocomplete="street-address" :error="errors.line" @blur="validateField('line')" />
      <FormField v-model="values.zip" label="Posta kodu" inputmode="numeric" autocomplete="postal-code" :error="errors.zip" @blur="validateField('zip')" />
      <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
      <BaseButton type="submit" variant="black" size="lg" block :loading="submitting">Kaydet</BaseButton>
    </form>
  </DialogShell>
</template>
