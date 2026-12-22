import { Router } from 'express'
import { conflict } from '../lib/errors'
import { parseBody } from '../lib/validate'
import { applicationLimiter } from '../middleware/rateLimits'
import { Application, User } from '../models'
import { applicationCreateSchema } from '../schemas'

export const applicationsRouter = Router()

/** Public: submit an application. Rate limited by IP. */
applicationsRouter.post('/', applicationLimiter, async (req, res) => {
  const data = parseBody(applicationCreateSchema, req)

  const existingUser = await User.exists({ email: data.email })
  if (existingUser) throw conflict('Bu email allaqachon ro‘yxatdan o‘tgan. Hisobingizga kiring.')

  const pending = await Application.exists({ email: data.email, status: 'PENDING' })
  if (pending) throw conflict('Bu email bilan ko‘rib chiqilayotgan ariza bor')

  const application = await Application.create({
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    age: data.age,
    region: data.region,
    direction: data.direction,
    motivation: data.motivation,
    parentalConsent: data.parentalConsent,
    parentalName: data.parentalName ?? null,
    parentalPhone: data.parentalPhone ?? null,
  })

  res.status(201).json({
    message: 'Ariza qabul qilindi. Admin ko‘rib chiqqach, emailingizga xabar yuboriladi.',
    application: {
      id: application._id.toString(),
      status: application.status,
      createdAt: application.createdAt,
    },
  })
})
