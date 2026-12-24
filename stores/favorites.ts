/** Favori ürünler. Yalnızca giriş yapan kullanıcıda, Firestore `favorites/{uid}` belgesinde tutulur. */
export const useFavoritesStore = defineStore('favorites', () => {
  const { $backend } = useNuxtApp()
  const auth = useAuthStore()
  const productIds = ref<string[]>([])
  let ready: Promise<void> | undefined

  const has = (productId: string) => productIds.value.includes(productId)

  async function load() {
    productIds.value = []
    if (!auth.user) return
    const stored = await (await $backend()).getDocument('favorites', auth.user.uid)
    productIds.value = stored?.productIds ?? []
  }

  function init(): Promise<void> {
    ready ??= auth.init().then(async () => {
      await load()
      watch(() => auth.user?.uid, load)
    })
    return ready
  }

  /** Ekler veya çıkarır; yeni durumu döner. */
  async function toggle(productId: string): Promise<boolean> {
    if (!auth.user) throw new Error('Favoriler için giriş yapılmalı.')
    const { uid } = auth.user
    const previous = productIds.value
    const added = !has(productId)
    productIds.value = added ? [productId, ...previous] : previous.filter((id) => id !== productId)
    try {
      await (await $backend()).setDocument('favorites', uid, { uid, productIds: productIds.value })
    } catch (error) {
      productIds.value = previous
      throw error
    }
    return added
  }

  return { productIds, has, init, toggle }
})
