import type { Brand, Category, Product, ShippingMethod } from '~/types'

/** Birden çok sayfanın paylaştığı katalog verisi. İlk istekten sonra yeniden çekilmez. */
export const useCatalogStore = defineStore('catalog', () => {
  const api = useApi()
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const shippingMethods = ref<ShippingMethod[]>([])
  /** Ürün detayında gezilen son ürünler (en yeni başta) */
  const recentProducts = ref<Product[]>([])

  async function loadCategories(): Promise<Category[]> {
    if (!categories.value.length) categories.value = await api.getCategories()
    return categories.value
  }

  async function loadBrands(): Promise<Brand[]> {
    if (!brands.value.length) brands.value = await api.getBrands()
    return brands.value
  }

  async function loadShippingMethods(): Promise<ShippingMethod[]> {
    if (!shippingMethods.value.length) shippingMethods.value = await api.getShippingMethods()
    return shippingMethods.value
  }

  function addRecent(product: Product) {
    recentProducts.value = [product, ...recentProducts.value.filter((p) => p.id !== product.id)].slice(0, 10)
  }

  return { categories, brands, shippingMethods, recentProducts, loadCategories, loadBrands, loadShippingMethods, addRecent }
})
