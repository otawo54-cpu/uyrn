import rateLimit from 'express-rate-limit'

const jsonMessage = (message: string) => ({ error: { message } })

/** Login: 10 attempts per 15 minutes per IP. */
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: jsonMessage('Juda ko‘p urinish. 15 daqiqadan keyin qayta urinib ko‘ring.'),
})

/** Public application form: 5 submissions per hour per IP. */
export const applicationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: jsonMessage('Ariza yuborish chegarasi oshdi. Bir soatdan keyin qayta urinib ko‘ring.'),
})
