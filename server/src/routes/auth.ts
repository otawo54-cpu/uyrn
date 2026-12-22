import bcrypt from 'bcrypt'
import { Router } from 'express'
import { env } from '../env'
import { authenticate } from '../middleware/auth'
import { loginLimiter } from '../middleware/rateLimits'
import { authCookieOptions, clearCookieOptions, publicUserFields, signToken, verifyPassword } from '../lib/auth'
import { unauthorized } from '../lib/errors'
import { parseBody } from '../lib/validate'
import { User } from '../models'
import { loginSchema } from '../schemas'

export const authRouter = Router()

// Compared against when the email is unknown, so response time does not reveal
// whether an account exists.
const dummyHash = bcrypt.hashSync('uyrn-dummy-password-for-timing', 12)

authRouter.post('/login', loginLimiter, async (req, res) => {
  const { email, password } = parseBody(loginSchema, req)

  const user = await User.findOne({ email }).select('+passwordHash')
  const passwordMatches = await verifyPassword(password, user?.passwordHash ?? dummyHash)

  if (!user || !passwordMatches || !user.isActive) {
    throw unauthorized('Email yoki parol noto‘g‘ri')
  }

  const token = signToken({ sub: user._id.toString(), email: user.email, role: user.role })
  res.cookie(env.COOKIE_NAME, token, authCookieOptions)

  res.json({
    user: {
      id: user._id.toString(),
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      phone: user.phone,
      region: user.region,
    },
  })
})

authRouter.post('/logout', (_req, res) => {
  res.clearCookie(env.COOKIE_NAME, clearCookieOptions)
  res.json({ ok: true })
})

authRouter.get('/me', authenticate, async (req, res) => {
  const user = await User.findById(req.user!.id).select(publicUserFields)

  if (!user) throw unauthorized('Foydalanuvchi topilmadi')

  res.json({ user: user.toJSON() })
})
