import { Router } from 'express'
import type { ApiResponse, Product, ProductListResponse, Suggestion } from '../../types'
import { normalizeSearch } from '../../utils/format'
import { badRequest } from '../errors'
import { listProducts, matchesText, readProductQuery, readString } from '../query'
import { db } from '../store'

export const searchRoutes = Router()

/** GET /search?q&...: /products ile aynı filtre, sıralama ve sayfalama parametreleri; q zorunlu */
searchRoutes.get('/search', (req, res) => {
  const query = readProductQuery(req)
  if (!query.q) throw badRequest('"q" parametresi zorunludur.')
  const body: ProductListResponse<Product> = listProducts(db.products, query)
  res.json(body)
})

/** GET /suggestions?q: yazarken gösterilen kategori, marka ve ürün önerileri */
searchRoutes.get('/suggestions', (req, res) => {
  const q = readString(req, 'q')
  if (!q) throw badRequest('"q" parametresi zorunludur.')
  const has = (text: string) => normalizeSearch(text).includes(normalizeSearch(q))

  const suggestions: Suggestion[] = [
    ...db.categories.filter((c) => has(c.name)).map((c): Suggestion => ({ type: 'category', label: c.name, href: `/kategori/${c.slug}` })),
    ...db.brands.filter((b) => has(b.name)).map((b): Suggestion => ({ type: 'brand', label: b.name, href: `/marka/${b.slug}` })),
    ...db.products
      .filter((p) => matchesText(p, q))
      .slice(0, 5)
      .map((p): Suggestion => ({ type: 'product', label: p.name, href: `/urun/${p.slug}` })),
  ]
  const body: ApiResponse<Suggestion[]> = { data: suggestions.slice(0, 8) }
  res.json(body)
})
