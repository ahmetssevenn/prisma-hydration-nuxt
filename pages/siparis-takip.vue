<script setup lang="ts">
/** SAYFA: sipariş sorgulama (CSR). Güvenlik kuralları gereği kullanıcı yalnızca kendi siparişini görebilir. */
import { ORDER_HELP } from '~/utils/infoPages'
import { email, required } from '~/utils/validators'

definePageMeta({ middleware: 'auth' })
useHead({ title: 'Sipariş Sorgulama' })
const { user } = useAuth()
const { items: orders, status, error, refresh } = useUserCollection('orders')
const { values, errors, validateField, submit } = useFormValidation(
  { email: user.value?.email ?? '', code: '' },
  { email: [required('Email'), email], code: [required('Sipariş numarası')] },
)

const onSubmit = () =>
  submit(async (form) => {
    const isOwner = form.email.trim().toLowerCase() === user.value?.email.toLowerCase()
    const order = isOwner && orders.value.find((o) => o.id === form.code.trim().toUpperCase())
    if (order) await navigateTo(`/hesabim/siparisler/${order.id}`)
    else errors.value.code = 'Bu bilgilerle hesabınıza ait bir sipariş bulunamadı.'
  })
</script>

<template>
  <InfoArticle title="Sipariş Sorgulama" variant="form" intro="Email adresinizi ve sipariş onayında verilen numarayı yazarak siparişinizin durumunu görebilirsiniz." :sections="ORDER_HELP">
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success'" />
    <form v-else class="stack-form" novalidate @submit.prevent="onSubmit">
      <div class="form-row">
        <FormField v-model="values.email" label="Email" type="email" autocomplete="email" :error="errors.email" @blur="validateField('email')" />
        <FormField v-model="values.code" label="Sipariş Numarası" placeholder="PR-…" :error="errors.code" />
      </div>
      <BaseButton type="submit" variant="black" size="lg" block>SORGULA</BaseButton>
    </form>
  </InfoArticle>
</template>
