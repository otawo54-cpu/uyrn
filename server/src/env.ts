import dotenv from 'dotenv'
import { z } from 'zod'

dotenv.config()

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  DATABASE_URL: z
    .string()
    .min(1, 'DATABASE_URL is required')
    .refine(
      (value) => /^mongodb(\+srv)?:\/\//.test(value),
      'DATABASE_URL must start with mongodb:// or mongodb+srv://',
    ),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must contain at least 32 characters'),
  JWT_EXPIRES_IN: z.string().min(1).default('7d'),
  FRONTEND_URL: z.url('FRONTEND_URL must be a full URL, for example http://localhost:5173'),
  COOKIE_NAME: z.string().min(1).default('uyrn_token'),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  const problems = parsed.error.issues.map((issue) => `- ${issue.path.join('.')}: ${issue.message}`)
  console.error('Environment variables are not valid:\n' + problems.join('\n'))
  process.exit(1)
}

export const env = parsed.data

export const isProduction = env.NODE_ENV === 'production'
export const frontendUrl = env.FRONTEND_URL.replace(/\/+$/, '')
