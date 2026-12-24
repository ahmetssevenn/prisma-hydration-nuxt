import type { UserBackend } from '~/services/backend'

/**
 * Yalnızca tarayıcıda çalışır (.client.ts). Firebase paketi büyük olduğu için
 * ilk ihtiyaç anında ayrı bir parça olarak indirilir.
 */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public
  let backend: Promise<UserBackend> | undefined

  async function load(): Promise<UserBackend> {
    // Nuxt "true" metnini boolean'a çevirir; .env biçiminden bağımsız olmak için metne çevirip karşılaştırıyoruz.
    const useEmulator = String(config.firebaseUseEmulator) === 'true'
    if (!config.firebaseApiKey && !useEmulator) {
      const { createDemoBackend } = await import('~/services/demoBackend')
      return createDemoBackend()
    }
    const { createFirebaseBackend } = await import('~/services/firebaseBackend')
    return createFirebaseBackend(
      {
        apiKey: String(config.firebaseApiKey || 'demo-key'),
        authDomain: config.firebaseAuthDomain,
        projectId: config.firebaseProjectId || 'demo-prisma',
        appId: config.firebaseAppId,
      },
      useEmulator,
    )
  }

  return { provide: { backend: () => (backend ??= load()) } }
})
