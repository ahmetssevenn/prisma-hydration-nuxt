import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createApp } from '~/server-api/app'
import type { Brand, Category, Product } from '~/types'

let server: Server
let base = ''

beforeAll(async () => {
  await new Promise<void>((resolve) => {
    server = createApp().listen(0, () => resolve())
  })
  base = `http://localhost:${(server.address() as AddressInfo).port}/api`
})
afterAll(() => {
  server.close()
})

async function get<T>(path: string) {
  const response = await fetch(base + path)
  const body = (await response.json()) as { data: T; meta: { total: number; page: number; totalPages: number } }
  return { status: response.status, ...body }
}

describe('katalog verisi', () => {
  it('ödevin istediği alt sınırları karşılar', async () => {
    expect((await get<Product[]>('/products')).meta.total).toBeGreaterThanOrEqual(100)
    expect((await get<Category[]>('/categories')).data.length).toBeGreaterThanOrEqual(10)
    expect((await get<Brand[]>('/brands')).data.length).toBeGreaterThanOrEqual(8)
  })
})

describe('GET /products', () => {
  it('kategoriye ve fiyata göre süzer', async () => {
    const { data } = await get<Product[]>('/products?category=mataralar&minPrice=300&limit=60')
    expect(data.length).toBeGreaterThan(0)
    expect(data.every((p) => p.categorySlug === 'mataralar' && (p.variants[0]?.price ?? 0) >= 300)).toBe(true)
  })

  it('fiyata göre sıralar', async () => {
    const prices = (await get<Product[]>('/products?sort=price-asc&limit=60')).data.map((p) => p.variants[0]?.price ?? 0)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
  })

  it('sayfalar çakışmaz', async () => {
    const first = await get<Product[]>('/products?limit=10&page=1')
    const second = await get<Product[]>('/products?limit=10&page=2')
    const ids = new Set([...first.data, ...second.data].map((p) => p.id))
    expect(ids.size).toBe(20)
    expect(first.meta.totalPages).toBe(Math.ceil(first.meta.total / 10))
  })

  it('geçersiz sorguya 400, olmayan ürüne 404 döner', async () => {
    expect((await get('/products?sort=yok')).status).toBe(400)
    expect((await get('/products/yok')).status).toBe(404)
  })
})

describe('GET /search', () => {
  it('Türkçe karakter ve büyük/küçük harf fark etmez', async () => {
    const plain = await get<Product[]>('/search?q=cilek')
    const turkish = await get<Product[]>(`/search?q=${encodeURIComponent('ÇİLEK')}`)
    expect(plain.meta.total).toBeGreaterThan(0)
    expect(turkish.meta.total).toBe(plain.meta.total)
  })
})
