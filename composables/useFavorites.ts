import type { Product } from '~/types'

/** Favori kalbi: misafirde giriş penceresini açar, üyede ekler/çıkarır. */
export function useFavorites() {
  const favorites = useFavoritesStore()
  const auth = useAuthStore()
  const ui = useUiStore()
  const toast = useToast()

  async function toggleFavorite(product: Product) {
    await favorites.init()
    if (!auth.isLoggedIn) {
      ui.open('login')
      return
    }
    try {
      const added = await favorites.toggle(product.id)
      toast.info(added ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.')
    } catch (error) {
      toast.error(errorMessage(error))
    }
  }

  return { isFavorite: favorites.has, toggleFavorite }
}
