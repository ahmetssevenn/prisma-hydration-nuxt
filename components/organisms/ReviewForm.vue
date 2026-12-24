<script setup lang="ts">
/** ORGANİZMA: yorum yazma formu. Kaydı üst bileşen yapar. */
import { required } from '~/utils/validators'

const props = defineProps<{ save: (review: { rating: number; title: string; text: string }) => Promise<void> }>()

const rating = ref(5)
const { values, errors, submitting, formError, validateField, submit } = useFormValidation({ title: '', text: '' }, { text: [required('Yorum')] })
const onSubmit = () => submit(({ title, text }) => props.save({ rating: rating.value, title: title.trim(), text: text.trim() }))
</script>

<template>
  <form class="review-form" novalidate @submit.prevent="onSubmit">
    <fieldset>
      <legend>Puanınız</legend>
      <button v-for="n in 5" :key="n" type="button" :aria-label="`${n} yıldız`" :aria-pressed="rating === n" @click="rating = n">
        <BaseIcon name="star" :size="24" :color="n <= rating ? '#000' : '#cbd3e3'" />
      </button>
    </fieldset>
    <FormField v-model="values.title" label="Başlık (isteğe bağlı)" maxlength="80" />
    <FormField v-model="values.text" label="Yorumunuz" multiline maxlength="1000" :error="errors.text" @blur="validateField('text')" />
    <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
    <BaseButton type="submit" variant="black" :loading="submitting">Yorumu gönder</BaseButton>
  </form>
</template>

<style scoped>
.review-form {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  margin-top: 16px;
  padding: 20px;
  background-color: #f7f7f7;
}

.review-form fieldset {
  display: flex;
  margin: 0;
  padding: 0;
}

.review-form legend {
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 500;
}

.review-form > .form-field {
  width: 100%;
}
</style>
