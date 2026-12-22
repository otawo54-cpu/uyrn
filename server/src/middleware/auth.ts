import type { Request, RequestHandler } from 'express'
import { env } from '../env'
import { publicUserFields, verifyToken } from '../lib/auth'
import { forbidden, unauthorized } from '../lib/errors'
import { User } from '../models'
import type { Role } from '../models/shared'

function readToken(req: Request): string | null {
  const fromCookie = (req.cookies as Record<string, string> | undefined)?.[env.COOKIE_NAME]
  if (fromCookie) return fromCookie

  // Also accept a bearer token, so tools like curl can call the API without cookies.
  const header = req.headers.authorization
  if (header?.startsWith('Bearer ')) return header.slice(7).trim()

  return null
}

/** Reads the session cookie, checks the JWT and loads the current user. */
export const authenticate: RequestHandler = async (req, _res, next) => {
  try {
    const token = readToken(req)
    if (!token) throw unauthorized()

    let payload
    try {
      payload = verifyToken(token)
    } catch {
      throw unauthorized('Sessiya yaroqsiz yoki muddati tugagan')
    }

    const user = await User.findById(payload.sub).select(`${publicUserFields} isActive`)

    if (!user || !user.isActive) throw unauthorized('Foydalanuvchi topilmadi yoki faol emas')

    req.user = {
      id: user._id.toString(),
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      phone: user.phone,
      region: user.region,
    }
    next()
  } catch (error) {
    next(error)
  }
}

/** Allows only the given roles. Use after `authenticate`. */
export function authorize(...roles: Role[]): RequestHandler {
  return (req, _res, next) => {
    if (!req.user) return next(unauthorized())
    if (!roles.includes(req.user.role)) return next(forbidden())
    next()
  }
}
