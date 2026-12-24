<script setup lang="ts">
/** ORGANİZMA: kart formu. Ödeme simülasyondur; kart numarasının yalnızca son 4 hanesi dışarı verilir. */
import { cardCvv, cardExpiry, cardNumber, required } from '~/utils/validators'

const props = defineProps<{ pay: (cardLast4: string) => Promise<void> }>()

const { values, errors, submitting, formError, validateField, submit } = useFormValidation(
  { holder: '', number: '', expiry: '', cvv: '' },
  { holder: [required('Kart üzerindeki isim')], number: [cardNumber], expiry: [(value) => cardExpiry(value)], cvv: [cardCvv] },
)

// Yazarken biçimlendir: 1234 5678 … ve AA/YY
watch(() => values.value.number, (value) => {
  values.value.number = value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
})
watch(() => values.value.expiry, (value) => {
  values.value.expiry = value.replace(/\D/g, '').slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2')
})
const onSubmit = () => submit((form) => props.pay(form.number.slice(-4)))
</script>

<template>
  <form class="stack-form" novalidate autocomplete="off" @submit.prevent="onSubmit">
    <p class="form-note">Ödeme simülasyondur, gerçek kart bilgisi girmeyin. Test kartı: 4242 4242 4242 4242, ileri bir tarih ve herhangi bir CVV.</p>
    <FormField v-model="values.holder" label="Kart üzerindeki isim" autocomplete="off" :error="errors.holder" @blur="validateField('holder')" />
    <FormField v-model="values.number" label="Kart numarası" inputmode="numeric" autocomplete="off" :error="errors.number" @blur="validateField('number')" />
    <div class="form-row">
      <FormField v-model="values.expiry" label="Son kullanma (AA/YY)" inputmode="numeric" autocomplete="off" :error="errors.expiry" @blur="validateField('expiry')" />
      <FormField v-model="values.cvv" label="CVV" inputmode="numeric" maxlength="3" autocomplete="off" :error="errors.cvv" @blur="validateField('cvv')" />
    </div>
    <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
    <BaseButton type="submit" variant="black" size="lg" block :loading="submitting">Siparişi Tamamla</BaseButton>
  </form>
</template>
