import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { env, frontendUrl } from './env'
import { HttpError } from './lib/errors'
import { errorHandler, notFoundHandler } from './middleware/errorHandler'
import { adminRouter } from './routes/admin'
import { applicationsRouter } from './routes/applications'
import { authRouter } from './routes/auth'
import { memberRouter } from './routes/member'
import { mentorRouter } from './routes/mentor'

export function createApp() {
  const app = express()

  // Render and other hosts sit behind a proxy, so rate limiting needs the real client IP.
  app.set('trust proxy', 1)
  app.disable('x-powered-by')

  app.use(helmet())
  app.use(
    cors({
      origin(origin, callback) {
        // No origin: curl, server-to-server calls, same-origin requests.
        if (!origin || origin === frontendUrl) {
          callback(null, true)
          return
        }
        callback(new HttpError(403, `Bu manzil (origin) uchun ruxsat yo‘q: ${origin}`))
      },
      credentials: true,
      methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      maxAge: 600,
    }),
  )

  app.use(express.json({ limit: '100kb' }))
  app.use(cookieParser())

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', env: env.NODE_ENV, uptime: Math.round(process.uptime()) })
  })

  app.use('/api/auth', authRouter)
  app.use('/api/applications', applicationsRouter)
  app.use('/api/admin', adminRouter)
  app.use('/api/member', memberRouter)
  app.use('/api/mentor', mentorRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
