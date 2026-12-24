import type { LocationQueryRaw } from 'vue-router'
import type { ProductQuery, SortKey } from '~/types'

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'price-asc', label: 'Fiyat artan' },
  { value: 'price-desc', label: 'Fiyat azalan' },
  { value: 'discount-asc', label: 'İndirim oranı artan' },
  { value: 'discount-desc', label: 'İndirim oranı azalan' },
  { value: 'oldest', label: 'İlk eklenen' },
  { value: 'newest', label: 'Son eklenen' },
]

/**
 * Ürün listeleme durumu. Filtre, sıralama ve sayfa adres çubuğunda tutulur; böylece
 * sunucu ilk sayfayı filtreli render eder, bağlantı paylaşılabilir ve geri tuşu çalışır.
 * @param scope sayfanın sabit filtresi (ör. kategori); kullanıcı değiştiremez
 */
export function useProductListing(scope: () => ProductQuery) {
  const api = useApi()
  const route = useRoute()
  const router = useRouter()

  const text = (name: string) => {
    const value = route.query[name]
    return typeof value === 'string' && value ? value : undefined
  }
  const number = (name: string) => {
    const value = Number(text(name))
    return Number.isFinite(value) && value >= 0 ? value : undefined
  }

  const query = computed<ProductQuery>(() => ({
    q: text('q'),
    sort: SORT_OPTIONS.find((option) => option.value === text('sirala'))?.value,
    brand: text('marka'),
    minPrice: number('min'),
    maxPrice: number('max'),
    inStock: text('stok') === '1' || undefined,
    page: Math.max(1, Math.floor(number('sayfa') ?? 1)),
    ...scope(),
  }))

  const { data, status, error, refresh } = useAsyncData(
    () => `products:${JSON.stringify(query.value)}`,
    () => (query.value.q ? api.search(query.value) : api.getProducts(query.value)),
  )

  /** Adresteki parametreleri değiştirir; sayfa dışındaki her değişiklik ilk sayfaya döner. */
  function setParams(changes: LocationQueryRaw) {
    return router.push({ query: { ...route.query, sayfa: undefined, ...changes } })
  }

  const selectedBrands = computed(() => query.value.brand?.split(',') ?? [])
  function toggleBrand(slug: string) {
    const next = selectedBrands.value.includes(slug) ? selectedBrands.value.filter((b) => b !== slug) : [...selectedBrands.value, slug]
    return setParams({ marka: next.join(',') || undefined })
  }

  const activeFilterCount = computed(
    () => selectedBrands.value.length + (query.value.inStock ? 1 : 0) + (query.value.minPrice !== undefined || query.value.maxPrice !== undefined ? 1 : 0),
  )
  const clearFilters = () => setParams({ marka: undefined, min: undefined, max: undefined, stok: undefined })

  return { query, data, status, error, refresh, setParams, selectedBrands, toggleBrand, activeFilterCount, clearFilters }
}
