import type { ProductFacets } from './catalog'

/** Express API'sinin tüm başarılı yanıtlarının ortak zarfı */
export interface ApiResponse<T> {
  data: T
}

export interface PageMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: PageMeta
}

export interface ProductListResponse<T> extends PaginatedResponse<T> {
  facets: ProductFacets
}

export type ApiErrorCode = 'BAD_REQUEST' | 'NOT_FOUND' | 'INTERNAL_ERROR'

export interface ApiErrorBody {
  error: { code: ApiErrorCode; message: string }
}
