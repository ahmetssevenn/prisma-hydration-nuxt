import type { NextFunction, Request, Response } from 'express'
import type { ApiErrorBody, ApiErrorCode } from '../types'

const STATUS: Record<ApiErrorCode, number> = { BAD_REQUEST: 400, NOT_FOUND: 404, INTERNAL_ERROR: 500 }

/** Rotalarda fırlatılır; errorHandler bunu ortak JSON biçimine çevirir. */
export class ApiError extends Error {
  constructor(
    readonly code: ApiErrorCode,
    message: string,
  ) {
    super(message)
  }
}

export const notFound = (what: string) => new ApiError('NOT_FOUND', `${what} bulunamadı.`)
export const badRequest = (message: string) => new ApiError('BAD_REQUEST', message)

// Express hata yakalayıcıyı dört parametresinden tanır; `next` kullanılmasa da imzada kalmalı.
export function errorHandler(error: Error, _req: Request, res: Response<ApiErrorBody>, _next: NextFunction) {
  if (error instanceof ApiError) {
    res.status(STATUS[error.code]).json({ error: { code: error.code, message: error.message } })
    return
  }
  console.error(error)
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Beklenmeyen bir hata oluştu.' } })
}
