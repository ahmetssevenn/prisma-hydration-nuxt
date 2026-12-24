import type { Product, ProductVariant } from '~/types'

/** Sepete ekleme akışı: kaydet, mini sepeti aç, hata varsa bildir. */
export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()

  const firstAvailable = (product: Product) => product.variants.find((variant) => variant.stock > 0)

  /** @returns eklendiyse true */
  async function addToCart(product: Product, variant: ProductVariant | undefined = firstAvailable(product), quantity = 1): Promise<boolean> {
    if (!variant || variant.stock < 1) {
      toast.error('Bu ürün stokta yok.')
      return false
    }
    try {
      await cart.add(product, variant, quantity)
      return true
    } catch (error) {
      toast.error(errorMessage(error))
      return false
    }
  }

  async function addAndShowCart(product: Product, variant?: ProductVariant, quantity = 1) {
    if (await addToCart(product, variant, quantity)) ui.open('cart')
  }

  return { addToCart, addAndShowCart }
}
