import { z } from 'zod'

const email = z.string().trim().toLowerCase().email('Email formati noto‘g‘ri').max(160)

const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s()-]{7,20}$/, 'Telefon raqami noto‘g‘ri')

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Parolni kiriting').max(72),
})

export const applicationCreateSchema = z
  .object({
    fullName: z.string().trim().min(3, 'F.I.Sh. kamida 3 belgi').max(120),
    email,
    phone,
    age: z.coerce.number().int().min(14, 'Yosh kamida 14').max(35, 'Yosh ko‘pi bilan 35'),
    region: z.string().trim().min(2).max(60),
    direction: z.string().trim().min(2).max(80),
    motivation: z
      .string()
      .trim()
      .min(50, 'Motivatsiya kamida 50 belgi bo‘lishi kerak')
      .max(500, 'Motivatsiya 500 belgidan oshmasin'),
    parentalConsent: z.coerce.boolean().default(false),
    parentalName: z.string().trim().max(120).optional(),
    parentalPhone: z.string().trim().max(20).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.age >= 18) return

    if (!data.parentalConsent) {
      ctx.addIssue({
        code: 'custom',
        path: ['parentalConsent'],
        message: '18 yoshdan kichik arizachilar uchun ota-ona roziligi majburiy',
      })
    }

    if (!data.parentalPhone) {
      ctx.addIssue({
        code: 'custom',
        path: ['parentalPhone'],
        message: '18 yoshdan kichik arizachilar uchun ota-ona telefoni majburiy',
      })
    }
  })

export const approveApplicationSchema = z
  .object({
    groupId: z.string().min(1).max(64).optional(),
    groupName: z.string().trim().min(2).max(80).optional(),
    mentorId: z.string().min(1).max(64).optional(),
    password: z.string().min(8, 'Parol kamida 8 belgi').max(72).optional(),
    reviewNote: z.string().trim().max(500).optional(),
  })
  .refine((data) => Boolean(data.groupId ?? data.groupName), {
    message: 'groupId yoki groupName berilishi kerak',
    path: ['groupId'],
  })

export const rejectApplicationSchema = z.object({
  reviewNote: z.string().trim().min(3).max(500).default('Sabab ko‘rsatilmagan'),
})

export const applicationListQuerySchema = z.object({
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']).optional(),
  q: z.string().trim().max(120).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
})

export const idParamsSchema = z.object({
  id: z.string().min(1).max(64),
})
