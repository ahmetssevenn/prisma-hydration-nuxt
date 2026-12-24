/** Express uygulaması. Dinlemeye index.ts'te başlar; testler uygulamayı buradan alır. */
import cors from 'cors'
import express from 'express'
import type { ApiResponse } from '../types'
import { errorHandler, notFound } from './errors'
import { catalogRoutes } from './routes/catalog'
import { productRoutes } from './routes/products'
import { searchRoutes } from './routes/search'
import { db } from './store'

export function createApp() {
  const app = express()
  app.disable('x-powered-by')
  app.use(cors({ methods: ['GET'] }))

  app.get('/api/health', (_req, res) => {
    const body: ApiResponse<{ status: string; products: number }> = { data: { status: 'ok', products: db.products.length } }
    res.json(body)
  })
  app.use('/api', productRoutes, catalogRoutes, searchRoutes)

  app.use(() => {
    throw notFound('Uç nokta')
  })
  app.use(errorHandler)
  return app
}
