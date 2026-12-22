import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { ApiError } from '@/lib/api'
import { roleHome, useAuth } from '@/lib/auth'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

const loginSchema = z.object({
  email: z.string().min(1, 'Emailni kiriting.').email('Email manzil noto‘g‘ri.'),
  password: z.string().min(1, 'Parolni kiriting.'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function Login() {
  const navigate = useNavigate()
  const { user, login } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  // Cookie hali yaroqli bo‘lsa, foydalanuvchi o‘z kabinetiga o‘tadi.
  useEffect(() => {
    if (user) navigate(roleHome[user.role], { replace: true })
  }, [user, navigate])

  const onSubmit = async (values: LoginFormValues) => {
    setSubmitError(null)

    try {
      const loggedIn = await login(values.email, values.password)
      navigate(roleHome[loggedIn.role], { replace: true })
    } catch (error) {
      setSubmitError(error instanceof ApiError ? error.message : 'Kirish amalga oshmadi')
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 py-10 sm:py-16">
        <div className="container-page">
          <Link
            to="/"
            className="mx-auto flex w-full max-w-md items-center gap-1.5 text-sm font-medium text-navy-400 transition-colors hover:text-navy-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Bosh sahifa
          </Link>

          <Card className="mx-auto mt-5 w-full max-w-md overflow-hidden">
            <div className="h-1 w-full bg-gold-400" />
            <CardContent className="p-7 sm:p-9">
              <div className="text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-lg font-extrabold text-gold-400">
                  U
                </span>
                <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-navy-900">
                  Xush kelibsiz
                </h1>
                <p className="mt-2 text-sm text-navy-500">
                  Kabinetingizga kirish uchun ma’lumotlarni kiriting.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="ism@gmail.com"
                      className={cn('pl-10', errors.email && 'border-red-400')}
                      {...register('email')}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-rejected-fg">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Parol</Label>
                    <a
                      href="#parol"
                      className="text-xs font-semibold text-navy-600 underline-offset-2 hover:text-navy-900 hover:underline"
                    >
                      Parolni unutdingizmi?
                    </a>
                  </div>
                  <div className="relative mt-1.5">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="••••••••"
                      className={cn('pl-10 pr-10', errors.password && 'border-red-400')}
                      {...register('password')}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((shown) => !shown)}
                      aria-label={showPassword ? 'Parolni yashirish' : 'Parolni ko‘rsatish'}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-navy-400 transition-colors hover:bg-navy-50 hover:text-navy-700"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1.5 text-xs font-medium text-rejected-fg">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-rejected-bg p-3 text-xs font-medium text-rejected-fg">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <Button type="submit" variant="accent" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Kirilmoqda…' : 'Kirish'}
                  <ArrowRight />
                </Button>

                <p className="text-center text-xs text-navy-400">
                  Parolni admin beradi. Kirish ishlamasa, admin bilan bog‘laning.
                </p>
              </form>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-line" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-3 text-xs font-medium uppercase tracking-wide text-navy-300">
                    yoki
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() =>
                  setSubmitError('Google orqali kirish hali mavjud emas. Email va parol bilan kiring.')
                }
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.86c2.26-2.09 3.56-5.17 3.56-8.87Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a11.99 11.99 0 0 0 0 10.76l3.98-3.09Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.7 0 3.99 2.47 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
                  />
                </svg>
                Google orqali kirish
              </Button>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-pending-fg/20 bg-pending-bg p-4">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-pending-fg" />
                <div>
                  <p className="text-sm font-semibold text-pending-fg">Arizangiz tasdiqlanmaganmi?</p>
                  <p className="mt-1 text-xs leading-relaxed text-pending-fg/90">
                    Kabinet arizangiz tasdiqlangandan keyin ochiladi. Natija haqida email va
                    Telegram orqali xabar beramiz.
                  </p>
                </div>
              </div>

              <p className="mt-6 text-center text-sm text-navy-500">
                Hisobingiz yo‘qmi?{' '}
                <Link
                  to="/apply"
                  className="font-semibold text-navy-900 underline-offset-2 hover:underline"
                >
                  Ariza topshiring
                </Link>
              </p>
            </CardContent>
          </Card>

          <p className="mx-auto mt-6 max-w-md text-center text-xs leading-relaxed text-navy-400">
            Kirish orqali siz{' '}
            <a href="#maxfiylik" className="underline underline-offset-2 hover:text-navy-600">
              foydalanish shartlari
            </a>{' '}
            va{' '}
            <a href="#maxfiylik" className="underline underline-offset-2 hover:text-navy-600">
              maxfiylik siyosati
            </a>
            ga rozilik bildirasiz.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
