import type { Validator } from '~/utils/validators'

/**
 * Metin alanlarından oluşan formlar için doğrulama ve gönderim durumu.
 * Bir alanın hatası ilk kez alandan çıkınca (blur) veya gönderimde görünür.
 */
export function useFormValidation<K extends string>(initial: Record<K, string>, rules: Partial<Record<K, Validator[]>>) {
  const keys = Object.keys(initial) as K[]
  const emptyErrors = () => Object.fromEntries(keys.map((key) => [key, ''])) as Record<K, string>

  const values = ref({ ...initial }) as Ref<Record<K, string>>
  const errors = ref(emptyErrors()) as Ref<Record<K, string>>
  const submitting = ref(false)
  const formError = ref('')

  function validateField(key: K): boolean {
    const failed = rules[key]?.map((rule) => rule(values.value[key])).find((message) => message !== null)
    errors.value[key] = failed ?? ''
    return !failed
  }

  function validate(): boolean {
    // every() ilk hatada durur; tüm hataların görünmesi için önce hepsi çalıştırılır.
    return keys.map(validateField).every(Boolean)
  }

  /** Geçerliyse işlemi çalıştırır; işlem hatasını formError'a yazar. */
  async function submit(action: (values: Record<K, string>) => Promise<void> | void) {
    if (submitting.value || !validate()) return
    submitting.value = true
    formError.value = ''
    try {
      await action({ ...values.value })
    } catch (error) {
      formError.value = errorMessage(error)
    } finally {
      submitting.value = false
    }
  }

  function reset(next: Record<K, string> = initial) {
    values.value = { ...next }
    errors.value = emptyErrors()
    formError.value = ''
  }

  return { values, errors, submitting, formError, validateField, submit, reset }
}
