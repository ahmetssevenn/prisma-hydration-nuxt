/** Express API'sinden gelen, herkese açık katalog verisinin tipleri */

export interface ProductVariant {
  id: string
  label: string
  /** Güncel satış fiyatı (₺) */
  price: number
  /** İndirimsiz liste fiyatı; indirim yoksa price ile aynıdır */
  listPrice: number
  stock: number
}

export interface ProductImage {
  src: string
  alt: string
}

export interface Product {
  id: string
  slug: string
  name: string
  brandSlug: string
  brandName: string
  categorySlug: string
  categoryName: string
  description: string[]
  images: ProductImage[]
  variantLabel: string
  variants: ProductVariant[]
  rating: number
  reviewCount: number
  barcode: string
  salesRank: number
  createdAt: string
}

export interface Category {
  slug: string
  name: string
  description: string
  image: string
  productCount: number
}

export interface Brand {
  slug: string
  name: string
  description: string
  color: string
  productCount: number
}

export interface Campaign {
  slug: string
  title: string
  summary: string
  image: string
  mobileImage: string
  endsAt: string
  productSlugs: string[]
}

export type BannerPlacement = 'hero' | 'category' | 'gallery'

export interface Banner {
  id: string
  placement: BannerPlacement
  image: string
  mobileImage: string | null
  alt: string
  href: string
  buttonLabel: string | null
}

export interface ShippingMethod {
  id: string
  name: string
  description: string
  price: number
}

export interface Coupon {
  code: string
  /** İndirim yüzdesi */
  percent: number
  minTotal: number
}

export interface CatalogReview {
  id: string
  productId: string
  rating: number
  title: string
  text: string
  author: string
  createdAt: string
}

export type SortKey = 'price-asc' | 'price-desc' | 'discount-asc' | 'discount-desc' | 'oldest' | 'newest'

export interface ProductQuery {
  q?: string
  category?: string
  brand?: string
  campaign?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  sort?: SortKey
  page?: number
  limit?: number
  ids?: string
}

export interface FacetItem {
  slug: string
  name: string
  count: number
}

export interface ProductFacets {
  categories: FacetItem[]
  brands: FacetItem[]
  price: { min: number; max: number }
}

export interface Suggestion {
  type: 'product' | 'category' | 'brand'
  label: string
  href: string
}
