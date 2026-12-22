import type { ErrorRequestHandler, RequestHandler } from 'express'
import { ZodError } from 'zod'
import { isProduction } from '../env'
import { HttpError } from '../lib/errors'

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({ error: { message: `${req.method} ${req.path} topilmadi` } })
}

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({
      error: {
        message: 'Ma’lumotlar noto‘g‘ri',
        details: error.issues.map((issue) => ({
          path: issue.path.map(String).join('.'),
          message: issue.message,
        })),
      },
    })
    return
  }

  if (error instanceof HttpError) {
    res.status(error.status).json({
      error: { message: error.message, ...(error.details ? { details: error.details } : {}) },
    })
    return
  }

  const name = (error as { name?: string } | null)?.name
  const code = (error as { code?: number } | null)?.code

  // Mongoose: noto‘g‘ri ObjectId.
  if (name === 'CastError') {
    res.status(400).json({ error: { message: 'ID formati noto‘g‘ri' } })
    return
  }
  // Mongoose: sxema validatsiyasi.
  if (name === 'ValidationError') {
    res.status(400).json({ error: { message: 'Ma’lumotlar noto‘g‘ri' } })
    return
  }
  // MongoDB: unique indeks buzildi.
  if (code === 11000) {
    res.status(409).json({ error: { message: 'Bu ma’lumot allaqachon mavjud' } })
    return
  }

  console.error('[api] unexpected error:', error)
  res.status(500).json({
    error: {
      message: isProduction ? 'Server xatosi yuz berdi' : String((error as Error)?.message ?? error),
    },
  })
}
