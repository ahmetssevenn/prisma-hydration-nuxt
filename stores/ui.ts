import type { Address, Product, ToastKind, ToastMessage } from '~/types'

type Panel = 'cart' | 'menu' | 'search' | 'filters' | 'login' | 'quick-view' | 'address'

/** Açık çekmece/modal ve bildirimler. Aynı anda tek panel açık olabilir. */
export const useUiStore = defineStore('ui', () => {
  const panel = ref<Panel | null>(null)
  const quickViewProduct = ref<Product | null>(null)
  /** Adres penceresinde düzenlenen kayıt; null ise yeni adres eklenir */
  const editedAddress = ref<Address | null>(null)
  const toasts = ref<ToastMessage[]>([])
  let nextToastId = 1

  function open(name: Panel) {
    panel.value = name
  }
  function close() {
    panel.value = null
  }
  function openQuickView(product: Product) {
    quickViewProduct.value = product
    panel.value = 'quick-view'
  }
  function openAddress(address: Address | null = null) {
    editedAddress.value = address
    panel.value = 'address'
  }

  function removeToast(id: number) {
    toasts.value = toasts.value.filter((toast) => toast.id !== id)
  }
  function addToast(kind: ToastKind, text: string) {
    const id = nextToastId++
    toasts.value.push({ id, kind, text })
    setTimeout(() => removeToast(id), 4000)
  }

  return { panel, quickViewProduct, editedAddress, toasts, open, close, openQuickView, openAddress, addToast, removeToast }
})
