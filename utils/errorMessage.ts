import { BackendError } from '~/services/backend'

/** Yakalanan hatadan kullanıcıya gösterilebilir bir mesaj üretir; teknik ayrıntı sızdırmaz. */
export function errorMessage(error: unknown): string {
  return error instanceof BackendError ? error.message : 'İşlem tamamlanamadı. Lütfen tekrar deneyin.'
}
