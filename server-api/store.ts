/** JSON dosyalarını açılışta bir kez okur ve tipli olarak sunar. */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Banner, Brand, Campaign, CatalogReview, Category, Coupon, Product, ShippingMethod } from '../types'

function load<T>(file: string): T {
  return JSON.parse(readFileSync(join(import.meta.dirname, 'data', file), 'utf8')) as T
}

export const db = {
  products: load<Product[]>('products.json'),
  reviews: load<CatalogReview[]>('reviews.json'),
  categories: load<Category[]>('categories.json'),
  brands: load<Brand[]>('brands.json'),
  banners: load<Banner[]>('banners.json'),
  campaigns: load<Campaign[]>('campaigns.json'),
  shippingMethods: load<ShippingMethod[]>('shipping-methods.json'),
  coupons: load<Coupon[]>('coupons.json'),
}
