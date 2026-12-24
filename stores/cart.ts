import type { CartItem, CartLine, Coupon, Product, ProductVariant } from '~/types'

const GUEST_KEY = 'prisma-guest-cart'

/**
 * Sepet. Misafirde localStorage'da, giriş yapınca Firestore `carts/{uid}` belgesinde tutulur.
 * Yalnızca ürün kimliği ve adet saklanır; fiyat ve stok her yüklemede API'den gelir.
 */
export const useCartStore = defineStore('cart', () => {
  const { $backend } = useNuxtApp()
  const api = useApi()
  const auth = useAuthStore()

  const items = ref<CartItem[]>([])
  const coupon = ref<Coupon | null>(null)
  const loading = ref(false)
  const failed = ref(false)

  const count = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const isEmpty = computed(() => items.value.length === 0)
  const totals = computed(() => calculateTotals(items.value, coupon.value, null))

  let ready: Promise<void> | undefined
  /** API'ye ulaşılamadığında bile kaybolmaması için saklanan ham satırlar */
  let lines: CartLine[] = []

  async function refresh() {
    failed.value = false
    if (!lines.length) {
      items.value = []
      return
    }
    try {
      const ids = [...new Set(lines.map((line) => line.productId))]
      const { data } = await api.getProducts({ ids: ids.join(','), limit: 60 })
      items.value = resolveItems(lines, new Map(data.map((p) => [p.id, p])))
      lines = items.value.map(toLine)
    } catch {
      failed.value = true
    }
  }

  const toLine = ({ productId, variantId, quantity }: CartItem): CartLine => ({ productId, variantId, quantity })

  async function save() {
    if (!auth.user) {
      writeStorage(GUEST_KEY, lines)
      return
    }
    const { uid } = auth.user
    await (await $backend()).setDocument('carts', uid, { uid, lines, updatedAt: new Date().toISOString() })
  }

  /** Oturuma göre sepeti yükler; girişte misafir sepetini hesaba taşır. */
  async function load() {
    loading.value = true
    try {
      const guest = readStorage<CartLine[]>(GUEST_KEY, [])
      if (auth.user) {
        const stored = await (await $backend()).getDocument('carts', auth.user.uid)
        lines = mergeLines(stored?.lines ?? [], guest)
        if (guest.length) {
          await save()
          writeStorage(GUEST_KEY, [])
        }
      } else {
        lines = guest
        coupon.value = null
      }
      await refresh()
    } catch {
      failed.value = true
    } finally {
      loading.value = false
    }
  }

  function init(): Promise<void> {
    ready ??= auth.init().then(async () => {
      await load()
      watch(() => auth.user?.uid, load)
    })
    return ready
  }

  async function change(next: CartItem[]) {
    items.value = next
    lines = next.map(toLine)
    await save()
  }

  async function add(product: Product, variant: ProductVariant, quantity: number) {
    await init()
    const merged = addLine(lines, { productId: product.id, variantId: variant.id, quantity })
    const products = new Map(items.value.map((item) => [item.productId, item.product]))
    products.set(product.id, product)
    await change(resolveItems(merged, products))
  }

  const isSame = (item: CartItem, target: CartItem) => item.productId === target.productId && item.variantId === target.variantId

  async function setQuantity(target: CartItem, quantity: number) {
    const limit = Math.min(MAX_QUANTITY, target.variant.stock)
    await change(items.value.map((item) => (isSame(item, target) ? { ...item, quantity: Math.max(1, Math.min(quantity, limit)) } : item)))
  }

  async function remove(target: CartItem) {
    await change(items.value.filter((item) => !isSame(item, target)))
  }

  async function clear() {
    coupon.value = null
    await change([])
  }

  return { items, coupon, loading, failed, count, isEmpty, totals, init, reload: load, add, setQuantity, remove, clear }
})
