import type { Ref } from 'vue'

/**
 * API 404 döndüyse hata sayfasını (error.vue) gösterir; sunucuda doğru HTTP kodu da böyle gider.
 * Diğer hatalar sayfanın kendi ErrorState ekranına bırakılır.
 */
export function useNotFound(error: Ref<{ statusCode?: number } | null | undefined>, what: string) {
  const isMissing = () => error.value?.statusCode === 404
  const create = () => createError({ statusCode: 404, statusMessage: 'Not Found', message: `${what} bulunamadı.`, fatal: true })

  if (isMissing()) throw create()
  if (import.meta.client) {
    watch(error, () => {
      if (isMissing()) showError(create())
    })
  }
}
