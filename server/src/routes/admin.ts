import { randomInt } from 'node:crypto'
import { Router } from 'express'
import type { FilterQuery } from 'mongoose'
import { Types } from 'mongoose'
import { hashPassword } from '../lib/auth'
import { badRequest, conflict, notFound } from '../lib/errors'
import { parseBody, parseParams, parseQuery } from '../lib/validate'
import { authenticate, authorize } from '../middleware/auth'
import { Application, Group, GroupMember, User } from '../models'
import type { ApplicationAttrs } from '../models/application'
import type { GroupDocument } from '../models/group'
import { approveApplicationSchema, applicationListQuerySchema, idParamsSchema, rejectApplicationSchema } from '../schemas'

export const adminRouter = Router()

adminRouter.use(authenticate, authorize('ADMIN'))

/** List applications with optional status filter, search and pagination. */
adminRouter.get('/applications', async (req, res) => {
  const { status, q, page, limit } = parseQuery(applicationListQuerySchema, req)

  const filter: FilterQuery<ApplicationAttrs> = {}
  if (status) filter.status = status
  if (q) {
    // MongoDB’da `contains` + `mode: insensitive` o‘rniga registrga befarq regex ishlatiladi.
    const pattern = new RegExp(escapeRegExp(q), 'i')
    filter.$or = [{ fullName: pattern }, { email: pattern }, { phone: pattern }]
  }

  const [documents, total] = await Promise.all([
    Application.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('group', 'name')
      .populate('user', 'email role'),
    Application.countDocuments(filter),
  ])

  res.json({
    items: documents.map((document) => document.toJSON()),
    pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
  })
})

/** Approve an application: create the member account and attach a group and mentor. */
adminRouter.patch('/applications/:id/approve', async (req, res) => {
  const { id } = parseParams(idParamsSchema, req)
  const body = parseBody(approveApplicationSchema, req)

  const temporaryPassword = body.password ?? generateTemporaryPassword()
  const passwordHash = await hashPassword(temporaryPassword)

  const application = await Application.findById(id)
  if (!application) throw notFound('Ariza topilmadi')
  if (application.status !== 'PENDING') throw conflict('Faqat PENDING holatdagi arizani tasdiqlash mumkin')

  const existingUser = await User.exists({ email: application.email })
  if (existingUser) throw conflict('Bu email uchun foydalanuvchi allaqachon mavjud')

  if (body.mentorId) {
    const mentor = await User.findById(body.mentorId).select('role')
    if (!mentor || mentor.role !== 'MENTOR') throw badRequest('Mentor topilmadi')
  }

  // MongoDB tranzaksiyasi replika to‘plamini talab qiladi, shuning uchun qadamlar
  // ketma-ket bajariladi. Xatolik bo‘lsa, hisob yaratilmaydi.
  let group: GroupDocument
  if (body.groupId) {
    const found = await Group.findById(body.groupId)
    if (!found) throw notFound('Guruh topilmadi')
    if (body.mentorId && found.mentorId?.toString() !== body.mentorId) {
      found.mentorId = new Types.ObjectId(body.mentorId)
      await found.save()
    }
    group = found
  } else {
    group = await Group.create({
      name: body.groupName!,
      direction: application.direction,
      region: application.region,
      mentorId: body.mentorId ? new Types.ObjectId(body.mentorId) : null,
    })
  }

  const user = await User.create({
    email: application.email,
    fullName: application.fullName,
    phone: application.phone,
    region: application.region,
    passwordHash,
    role: 'MEMBER',
  })

  await GroupMember.create({ groupId: group._id, userId: user._id })

  application.status = 'APPROVED'
  application.userId = user._id
  application.groupId = group._id
  application.reviewedById = new Types.ObjectId(req.user!.id)
  application.reviewedAt = new Date()
  application.reviewNote = body.reviewNote ?? null
  const updated = await application.save()

  res.json({
    message: 'Ariza tasdiqlandi. A’zo hisobi yaratildi.',
    user: {
      id: user._id.toString(),
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      phone: user.phone,
      region: user.region,
      createdAt: user.createdAt,
    },
    group: {
      id: group._id.toString(),
      name: group.name,
      mentorId: group.mentorId ? group.mentorId.toString() : null,
    },
    application: updated.toJSON(),
    // Shown only once, when the admin did not set a password.
    ...(body.password ? {} : { temporaryPassword }),
  })
})

/** Reject an application with a reason. */
adminRouter.patch('/applications/:id/reject', async (req, res) => {
  const { id } = parseParams(idParamsSchema, req)
  const { reviewNote } = parseBody(rejectApplicationSchema, req)

  const application = await Application.findById(id)
  if (!application) throw notFound('Ariza topilmadi')
  if (application.status !== 'PENDING') throw conflict('Faqat PENDING holatdagi arizani rad etish mumkin')

  application.status = 'REJECTED'
  application.reviewNote = reviewNote
  application.reviewedById = new Types.ObjectId(req.user!.id)
  application.reviewedAt = new Date()
  const updated = await application.save()

  res.json({ message: 'Ariza rad etildi.', application: updated.toJSON() })
})

function generateTemporaryPassword(length = 14): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'
  let password = ''
  for (let i = 0; i < length; i += 1) {
    password += alphabet[randomInt(alphabet.length)]
  }
  return password
}

/** Qidiruv matnidagi regex belgilarini oddiy matnga aylantiradi. */
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
