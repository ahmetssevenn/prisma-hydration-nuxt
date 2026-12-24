import { Router } from 'express'
import type { ApiResponse, Banner, BannerPlacement, Brand, Campaign, Category, Coupon, ShippingMethod } from '../../types'
import { badRequest, notFound } from '../errors'
import { readString } from '../query'
import { db } from '../store'

export const catalogRoutes = Router()

const PLACEMENTS: readonly string[] = ['hero', 'category', 'gallery'] satisfies BannerPlacement[]

catalogRoutes.get('/categories', (_req, res) => {
  const body: ApiResponse<Category[]> = { data: db.categories }
  res.json(body)
})

catalogRoutes.get('/categories/:slug', (req, res) => {
  const category = db.categories.find((c) => c.slug === req.params.slug)
  if (!category) throw notFound('Kategori')
  const body: ApiResponse<Category> = { data: category }
  res.json(body)
})

catalogRoutes.get('/brands', (_req, res) => {
  const body: ApiResponse<Brand[]> = { data: db.brands }
  res.json(body)
})

catalogRoutes.get('/brands/:slug', (req, res) => {
  const brand = db.brands.find((b) => b.slug === req.params.slug)
  if (!brand) throw notFound('Marka')
  const body: ApiResponse<Brand> = { data: brand }
  res.json(body)
})

catalogRoutes.get('/campaigns', (_req, res) => {
  const body: ApiResponse<Campaign[]> = { data: db.campaigns }
  res.json(body)
})

catalogRoutes.get('/campaigns/:slug', (req, res) => {
  const campaign = db.campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) throw notFound('Kampanya')
  const body: ApiResponse<Campaign> = { data: campaign }
  res.json(body)
})

/** GET /banners?placement=hero|category|gallery */
catalogRoutes.get('/banners', (req, res) => {
  const placement = readString(req, 'placement')
  if (placement && !PLACEMENTS.includes(placement)) throw badRequest(`Geçersiz banner alanı: ${placement}`)
  const body: ApiResponse<Banner[]> = { data: db.banners.filter((b) => !placement || b.placement === placement) }
  res.json(body)
})

catalogRoutes.get('/shipping-methods', (_req, res) => {
  const body: ApiResponse<ShippingMethod[]> = { data: db.shippingMethods }
  res.json(body)
})

catalogRoutes.get('/coupons/:code', (req, res) => {
  const code = req.params.code.toUpperCase()
  const coupon = db.coupons.find((c) => c.code === code)
  if (!coupon) throw notFound('Kupon')
  const body: ApiResponse<Coupon> = { data: coupon }
  res.json(body)
})
