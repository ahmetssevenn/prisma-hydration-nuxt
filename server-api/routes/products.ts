import { Router } from 'express'
import type { ApiResponse, CatalogReview, PaginatedResponse, Product, ProductListResponse } from '../../types'
import { notFound } from '../errors'
import { listProducts, paginate, readPaging, readProductQuery } from '../query'
import { db } from '../store'

export const productRoutes = Router()

function findProduct(slug: string): Product {
  const product = db.products.find((p) => p.slug === slug)
  if (!product) throw notFound('Ürün')
  return product
}

/** GET /products?category&brand&campaign&minPrice&maxPrice&inStock&sort&page&limit&ids */
productRoutes.get('/products', (req, res) => {
  const query = readProductQuery(req)
  let source = db.products
  if (query.campaign) {
    const campaign = db.campaigns.find((c) => c.slug === query.campaign)
    if (!campaign) throw notFound('Kampanya')
    source = source.filter((p) => campaign.productSlugs.includes(p.slug))
  }
  const body: ProductListResponse<Product> = listProducts(source, query)
  res.json(body)
})

/** GET /products/best-sellers: "Çok Satanlar" şeridi. Dinamik :slug rotasından önce tanımlanmalı. */
productRoutes.get('/products/best-sellers', (_req, res) => {
  const body: ApiResponse<Product[]> = { data: [...db.products].sort((a, b) => b.salesRank - a.salesRank).slice(0, 10) }
  res.json(body)
})

/** GET /products/:slug */
productRoutes.get('/products/:slug', (req, res) => {
  const body: ApiResponse<Product> = { data: findProduct(req.params.slug) }
  res.json(body)
})

/** GET /products/:slug/related: önce aynı kategori, eksik kalırsa aynı marka */
productRoutes.get('/products/:slug/related', (req, res) => {
  const product = findProduct(req.params.slug)
  const others = db.products.filter((p) => p.id !== product.id)
  const sameCategory = others.filter((p) => p.categorySlug === product.categorySlug)
  const sameBrand = others.filter((p) => p.brandSlug === product.brandSlug && p.categorySlug !== product.categorySlug)
  const body: ApiResponse<Product[]> = { data: [...sameCategory, ...sameBrand].slice(0, 10) }
  res.json(body)
})

/** GET /products/:slug/reviews?page&limit: katalogla gelen örnek yorumlar */
productRoutes.get('/products/:slug/reviews', (req, res) => {
  const product = findProduct(req.params.slug)
  const { page, limit } = readPaging(req)
  const reviews = db.reviews.filter((r) => r.productId === product.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const body: PaginatedResponse<CatalogReview> = paginate(reviews, page, limit)
  res.json(body)
})
