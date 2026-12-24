/** Listeleme uçlarının ortak mantığı: sorgu doğrulama, filtreleme, sıralama, sayfalama, facet sayıları. */
import type { Request } from 'express'
import type { FacetItem, PageMeta, Product, ProductFacets, ProductListResponse, ProductQuery, SortKey } from '../types'
import { discountPercent, normalizeSearch } from '../utils/format'
import { badRequest } from './errors'

export const DEFAULT_LIMIT = 12
export const MAX_LIMIT = 60

const firstPrice = (p: Product) => p.variants[0]?.price ?? 0
const firstListPrice = (p: Product) => p.variants[0]?.listPrice ?? 0
const discount = (p: Product) => discountPercent(firstListPrice(p), firstPrice(p))
export const isInStock = (p: Product) => p.variants.some((v) => v.stock > 0)

const SORTERS: Record<SortKey, (a: Product, b: Product) => number> = {
  'price-asc': (a, b) => firstPrice(a) - firstPrice(b),
  'price-desc': (a, b) => firstPrice(b) - firstPrice(a),
  'discount-asc': (a, b) => discount(a) - discount(b),
  'discount-desc': (a, b) => discount(b) - discount(a),
  oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
}
const isSortKey = (value: string): value is SortKey => Object.hasOwn(SORTERS, value)

export function readString(req: Request, name: string): string | undefined {
  const value = req.query[name]
  if (value === undefined || value === '') return undefined
  if (typeof value !== 'string') throw badRequest(`"${name}" parametresi tek bir değer olmalı.`)
  return value
}

export function readNumber(req: Request, name: string, min: number): number | undefined {
  const raw = readString(req, name)
  if (raw === undefined) return undefined
  const value = Number(raw)
  if (!Number.isFinite(value) || value < min) throw badRequest(`"${name}" parametresi en az ${min} olan bir sayı olmalı.`)
  return value
}

export function readPaging(req: Request): { page: number; limit: number } {
  return {
    page: Math.floor(readNumber(req, 'page', 1) ?? 1),
    limit: Math.min(MAX_LIMIT, Math.floor(readNumber(req, 'limit', 1) ?? DEFAULT_LIMIT)),
  }
}

export function readProductQuery(req: Request): ProductQuery {
  const sort = readString(req, 'sort')
  if (sort !== undefined && !isSortKey(sort)) throw badRequest(`Geçersiz sıralama: ${sort}`)
  return {
    ...readPaging(req),
    sort,
    q: readString(req, 'q'),
    category: readString(req, 'category'),
    brand: readString(req, 'brand'),
    campaign: readString(req, 'campaign'),
    minPrice: readNumber(req, 'minPrice', 0),
    maxPrice: readNumber(req, 'maxPrice', 0),
    inStock: readString(req, 'inStock') === 'true',
    ids: readString(req, 'ids'),
  }
}

export function matchesText(product: Product, q: string): boolean {
  const haystack = normalizeSearch(`${product.name} ${product.brandName} ${product.categoryName}`)
  return normalizeSearch(q)
    .split(/\s+/)
    .every((word) => haystack.includes(word))
}

export function paginate<T>(items: T[], page: number, limit: number): { data: T[]; meta: PageMeta } {
  const totalPages = Math.max(1, Math.ceil(items.length / limit))
  return {
    data: items.slice((page - 1) * limit, page * limit),
    meta: { page, limit, total: items.length, totalPages },
  }
}

function countBy(products: Product[], pick: (p: Product) => { slug: string; name: string }): FacetItem[] {
  const counts = new Map<string, FacetItem>()
  for (const product of products) {
    const { slug, name } = pick(product)
    const item = counts.get(slug)
    if (item) item.count++
    else counts.set(slug, { slug, name, count: 1 })
  }
  return [...counts.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr'))
}

/** Facet'ler marka/fiyat/stok filtresinden ÖNCEKİ listeden hesaplanır; seçim yapınca diğer seçenekler kaybolmaz. */
function buildFacets(products: Product[]): ProductFacets {
  const prices = products.map(firstPrice)
  return {
    categories: countBy(products, (p) => ({ slug: p.categorySlug, name: p.categoryName })),
    brands: countBy(products, (p) => ({ slug: p.brandSlug, name: p.brandName })),
    price: prices.length ? { min: Math.min(...prices), max: Math.max(...prices) } : { min: 0, max: 0 },
  }
}

/** @param source kampanya gibi önceden daraltılmış ürün kümesi */
export function listProducts(source: Product[], query: ProductQuery): ProductListResponse<Product> {
  const ids = query.ids?.split(',')
  const brands = query.brand?.split(',')

  const scope = source.filter(
    (p) =>
      (!ids || ids.includes(p.id)) &&
      (!query.category || p.categorySlug === query.category) &&
      (!query.q || matchesText(p, query.q)),
  )
  const filtered = scope.filter(
    (p) =>
      (!brands || brands.includes(p.brandSlug)) &&
      (query.minPrice === undefined || firstPrice(p) >= query.minPrice) &&
      (query.maxPrice === undefined || firstPrice(p) <= query.maxPrice) &&
      (!query.inStock || isInStock(p)),
  )
  const sorted = filtered.sort(SORTERS[query.sort ?? 'newest'])
  return { ...paginate(sorted, query.page ?? 1, query.limit ?? DEFAULT_LIMIT), facets: buildFacets(scope) }
}
