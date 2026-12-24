import type { CollectionMap } from '~/types'

type OwnedCollection = 'addresses' | 'orders' | 'reviews'

/** Giriş yapan kullanıcının bir koleksiyondaki belgeleri: listele, kaydet, sil. */
export function useUserCollection<C extends OwnedCollection>(name: C) {
  const { $backend } = useNuxtApp()
  const auth = useAuthStore()

  const { data, status, error, refresh } = useAsyncData(
    `user:${name}`,
    async (): Promise<CollectionMap[C][]> => {
      await auth.init()
      if (!auth.user) return []
      return (await $backend()).findDocuments(name, 'uid', auth.user.uid)
    },
    // Hesap değiştirildiğinde önceki kullanıcının verisi önbellekten gösterilmesin
    { server: false, default: () => [], getCachedData: () => undefined },
  )

  async function save(item: CollectionMap[C]) {
    await (await $backend()).setDocument(name, item.id, item)
    await refresh()
  }
  async function remove(id: string) {
    await (await $backend()).removeDocument(name, id)
    await refresh()
  }

  return { items: data, status, error, refresh, save, remove }
}
