import { FetchError } from 'ofetch'
import type {
  ApiErrorBody, ApiResponse, Banner, Brand, Campaign, CatalogReview, Category, Coupon, PaginatedResponse,
  Product, ProductListResponse, ProductQuery, ShippingMethod, Suggestion,
} from '~/types'

/** Express API istemcisi. Tüm uçlar burada tiplenir; sayfalar URL bilmez. */
export function useApi() {
  const config = useRuntimeConfig()
  // Sunucuda apiBase (özel), tarayıcıda public.apiBase kullanılır.
  const baseURL = import.meta.server ? config.apiBase : config.public.apiBase

  const request = <T>(path: string, query?: object) => $fetch<T>(path, { baseURL, query })
  const requestData = async <T>(path: string, query?: object) => (await request<ApiResponse<T>>(path, query)).data

  return {
    getProducts: (query: ProductQuery) => request<ProductListResponse<Product>>('/products', query),
    getBestSellers: () => requestData<Product[]>('/products/best-sellers'),
    getProduct: (slug: string) => requestData<Product>(`/products/${encodeURIComponent(slug)}`),
    getRelatedProducts: (slug: string) => requestData<Product[]>(`/products/${encodeURIComponent(slug)}/related`),
    getProductReviews: (slug: string) => request<PaginatedResponse<CatalogReview>>(`/products/${encodeURIComponent(slug)}/reviews`, { limit: 60 }),
    getCategories: () => requestData<Category[]>('/categories'),
    getCategory: (slug: string) => requestData<Category>(`/categories/${encodeURIComponent(slug)}`),
    getBrands: () => requestData<Brand[]>('/brands'),
    getBrand: (slug: string) => requestData<Brand>(`/brands/${encodeURIComponent(slug)}`),
    getCampaigns: () => requestData<Campaign[]>('/campaigns'),
    getCampaign: (slug: string) => requestData<Campaign>(`/campaigns/${encodeURIComponent(slug)}`),
    getBanners: () => requestData<Banner[]>('/banners'),
    getShippingMethods: () => requestData<ShippingMethod[]>('/shipping-methods'),
    getCoupon: (code: string) => requestData<Coupon>(`/coupons/${encodeURIComponent(code)}`),
    search: (query: ProductQuery) => request<ProductListResponse<Product>>('/search', query),
    getSuggestions: (q: string) => requestData<Suggestion[]>('/suggestions', { q }),
  }
}

/** API hatasının kullanıcıya gösterilecek mesajı */
export function apiErrorMessage(error: unknown): string {
  const body = error instanceof FetchError ? (error.data as ApiErrorBody | undefined) : undefined
  return body?.error.message ?? 'Sunucuya ulaşılamadı. Lütfen tekrar deneyin.'
}
