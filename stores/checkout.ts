import type { Address, Order, ShippingMethod } from '~/types'

const createOrderId = () => `PR-${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 4)}`.toUpperCase()

/** Çok adımlı ödeme: adres → kargo → ödeme. Seçimler adımlar arasında burada taşınır. */
export const useCheckoutStore = defineStore('checkout', () => {
  const { $backend } = useNuxtApp()
  const cart = useCartStore()
  const auth = useAuthStore()

  const address = ref<Address | null>(null)
  const shipping = ref<ShippingMethod | null>(null)
  const totals = computed(() => calculateTotals(cart.items, cart.coupon, shipping.value))

  /** Siparişi kaydeder ve sepeti boşaltır. Gerçek ödeme alınmaz; kart numarası buraya hiç gelmez. */
  async function placeOrder(cardLast4: string): Promise<Order> {
    if (!auth.user || !address.value || !shipping.value || cart.isEmpty) throw new Error('Ödeme adımları eksik.')
    const { id: _id, uid: _uid, ...addressFields } = address.value
    const order: Order = {
      id: createOrderId(),
      uid: auth.user.uid,
      createdAt: new Date().toISOString(),
      status: 'preparing',
      items: cart.items.map((item) => ({
        productId: item.productId,
        slug: item.product.slug,
        name: item.product.name,
        variantLabel: item.variant.label,
        image: item.product.images[0]?.src ?? '',
        unitPrice: item.variant.price,
        quantity: item.quantity,
      })),
      address: addressFields,
      shippingMethod: shipping.value.name,
      cardLast4,
      totals: totals.value,
    }
    await (await $backend()).setDocument('orders', order.id, order)
    return order
  }

  function reset() {
    address.value = null
    shipping.value = null
  }

  return { address, shipping, totals, placeOrder, reset }
})
