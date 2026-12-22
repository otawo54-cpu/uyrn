import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DIRECTION_OPTIONS, REGIONS } from '@/data/mockData'
import { cn } from '@/lib/utils'

const DIRECTIONS = ['Iqtisodiyot', 'Xalqaro munosabatlar', 'Jamoat siyosati'] as const

const applySchema = z
  .object({
    fullName: z.string().min(3, 'Ism va familiyani to‘liq kiriting.'),
    age: z
      .string()
      .min(1, 'Yoshni kiriting.')
      .refine((value) => Number.isFinite(Number(value)), 'Yoshni raqam bilan kiriting.')
      .refine(
        (value) => Number(value) >= 13 && Number(value) <= 25,
        'Yosh 13 dan 25 gacha bo‘lishi kerak.',
      ),
    region: z.string().min(1, 'Viloyatni tanlang.'),
    city: z.string().min(2, 'Shahar yoki tumanni kiriting.'),
    school: z.string().min(2, 'Maktab yoki universitetni kiriting.'),
    direction: z.enum(DIRECTIONS, { message: 'Yo‘nalishni tanlang.' }),
    email: z.string().email('Email manzil noto‘g‘ri.'),
    telegram: z
      .string()
      .regex(/^@[A-Za-z0-9_]{3,32}$/, 'Format: @username (3–32 belgi).'),
    motivation: z
      .string()
      .min(50, 'Kamida 50 belgi yozing.')
      .max(500, '500 belgidan oshmasin.'),
    parentConsent: z.boolean().optional(),
    privacyAccepted: z.boolean().refine((value) => value, {
      message: 'Maxfiylik siyosatiga rozilik bering.',
    }),
  })
  .superRefine((data, ctx) => {
    if (Number(data.age) < 18 && !data.parentConsent) {
      ctx.addIssue({
        code: 'custom',
        path: ['parentConsent'],
        message: '18 yoshga to‘lmaganlar uchun ota-ona roziligi majburiy.',
      })
    }
  })

type ApplyFormValues = z.infer<typeof applySchema>

const APPLY_STEPS = [
  {
    title: 'Formani to‘ldiring',
    description: 'Asosiy ma’lumotlar, yo‘nalish va motivatsiya. 5 daqiqa vaqt oladi.',
    icon: Sparkles,
  },
  {
    title: 'Ariza ko‘rib chiqiladi',
    description: 'Har bir arizani jamoa a’zosi qo‘lda o‘qiydi. Javob 5 ish kunida.',
    icon: Clock,
  },
  {
    title: 'Suhbat va guruh',
    description: 'Qisqa onlayn suhbatdan so‘ng mentor va guruhga biriktirasiz.',
    icon: CheckCircle2,
  },
]

export default function Apply() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ApplyFormValues>({
    resolver: zodResolver(applySchema),
    defaultValues: {
      fullName: '',
      age: '',
      region: '',
      city: '',
      school: '',
      direction: undefined,
      email: '',
      telegram: '',
      motivation: '',
      parentConsent: false,
      privacyAccepted: false,
    },
  })

  const ageValue = Number(watch('age'))
  const isMinor = Number.isFinite(ageValue) && ageValue >= 13 && ageValue < 18
  const motivation = watch('motivation') ?? ''
  const direction = watch('direction')

  const onSubmit = async (values: ApplyFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600))
    console.info('Ariza yuborildi:', values)
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 py-10 sm:py-14">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* LEFT */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-400 transition-colors hover:text-navy-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Bosh sahifa
            </Link>
            <p className="section-eyebrow mt-8">Ariza</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
              Tadqiqot jamoasiga qo‘shiling
            </h1>
            <p className="mt-4 text-base leading-relaxed text-navy-500">
              Biz yosh tadqiqotchilarni izlayapmiz: qiziquvchan, sabrli va jamoada ishlashga
              tayyor. Oldingi tajriba talab qilinmaydi.
            </p>

            <ol className="relative mt-9 space-y-6 border-l border-line pl-7">
              {APPLY_STEPS.map((step, index) => {
                const Icon = step.icon
                return (
                  <li key={step.title} className="relative">
                    <span className="absolute -left-[43px] flex h-8 w-8 items-center justify-center rounded-full border border-line bg-white text-xs font-bold text-navy-800 shadow-sm">
                      {index + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-gold-500" />
                      <h2 className="text-sm font-bold text-navy-900">{step.title}</h2>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-navy-500">{step.description}</p>
                  </li>
                )
              })}
            </ol>

            <div className="mt-9 rounded-2xl border border-line bg-white p-5 shadow-card">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-100 text-gold-700">
                  <ShieldCheck className="h-4.5 w-4.5 h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="text-sm font-bold text-navy-900">Ma’lumotlaringiz xavfsiz</p>
                  <p className="mt-1 text-sm leading-relaxed text-navy-500">
                    Arizangiz faqat tanlov komissiyasi tomonidan ko‘riladi. Uchinchi shaxslarga
                    berilmaydi.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-6 text-sm text-navy-400">
              Savolingiz bormi?{' '}
              <a
                href="https://t.me/uyrn_support"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-navy-800 underline-offset-2 hover:underline"
              >
                @uyrn_support
              </a>
            </p>
          </div>

          {/* RIGHT */}
          <Card className="overflow-hidden">
            <div className="border-b border-line bg-white px-6 py-5 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-navy-900">Ishtirokchi arizasi</h2>
                  <p className="mt-1 text-sm text-navy-400">
                    <span className="text-red-600">*</span> belgili maydonlar majburiy.
                  </p>
                </div>
                <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-600">
                  2026 · Bahor to‘plami
                </span>
              </div>
            </div>

            <CardContent className="p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-approved-bg text-approved-fg">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-navy-900">
                    Arizangiz qabul qilindi!
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy-500">
                    Rahmat! Arizani 5 ish kuni ichida ko‘rib chiqamiz. Natija haqida email va
                    Telegram orqali xabar beramiz.
                  </p>
                  <div className="mx-auto mt-6 max-w-sm rounded-xl bg-navy-50 p-4 text-left text-sm text-navy-600">
                    <p className="font-semibold text-navy-900">Keyingi qadam</p>
                    <p className="mt-1">
                      Telegram akkauntingizni tekshiring. Suhbat havolasi shu yerga keladi.
                    </p>
                  </div>
                  <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <Button asChild variant="accent">
                      <Link to="/">Bosh sahifa</Link>
                    </Button>
                    <Button variant="outline" onClick={() => setSubmitted(false)}>
                      Yangi ariza
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                  <div>
                    <Label htmlFor="fullName">
                      Ism va familiya <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      placeholder="Masalan: Dilnoza Karimova"
                      autoComplete="name"
                      className={cn('mt-1.5', errors.fullName && 'border-red-400')}
                      {...register('fullName')}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-rejected-fg">{errors.fullName.message}</p>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="age">
                        Yosh <span className="text-red-600">*</span>
                      </Label>
                      <Input
                        id="age"
                        type="number"
                        inputMode="numeric"
                        min={13}
                        max={25}
                        placeholder="17"
                        className={cn('mt-1.5', errors.age && 'border-red-400')}
                        {...register('age')}
                      />
                      <p className="mt-1 text-xs text-navy-400">13–25 yosh</p>
                      {errors.age && (
                        <p className="mt-1 text-xs font-medium text-rejected-fg">{errors.age.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="region">
                        Viloyat <span className="text-red-600">*</span>
                      </Label>
                      <Controller
                        control={control}
                        name="region"
                        render={({ field }) => (
                          <Select value={field.value || undefined} onValueChange={field.onChange}>
                            <SelectTrigger
                              id="region"
                              className={cn('mt-1.5', errors.region && 'border-red-400')}
                              aria-invalid={Boolean(errors.region)}
                            >
                              <SelectValue placeholder="Viloyatni tanlang" />
                            </SelectTrigger>
                            <SelectContent>
                              {REGIONS.map((region) => (
                                <SelectItem key={region} value={region}>
                                  {region}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.region && (
                        <p className="mt-1 text-xs font-medium text-rejected-fg">{errors.region.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="city">
                        Shahar / tuman <span className="text-red-600">*</span>
                      </Label>
                      <Input
                        id="city"
                        placeholder="Masalan: Yunusobod"
                        className={cn('mt-1.5', errors.city && 'border-red-400')}
                        {...register('city')}
                      />
                      {errors.city && (
                        <p className="mt-1.5 text-xs font-medium text-rejected-fg">{errors.city.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="school">
                        Maktab yoki universitet <span className="text-red-600">*</span>
                      </Label>
                      <Input
                        id="school"
                        placeholder="Masalan: TDIU, 2-kurs"
                        className={cn('mt-1.5', errors.school && 'border-red-400')}
                        {...register('school')}
                      />
                      {errors.school && (
                        <p className="mt-1.5 text-xs font-medium text-rejected-fg">{errors.school.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label>
                      Yo‘nalish <span className="text-red-600">*</span>
                    </Label>
                    <Controller
                      control={control}
                      name="direction"
                      render={({ field }) => (
                        <RadioGroup
                          value={field.value}
                          onValueChange={field.onChange}
                          className="mt-2 gap-3"
                        >
                          {DIRECTION_OPTIONS.map((option) => {
                            const checked = direction === option.value
                            return (
                              <label
                                key={option.id}
                                htmlFor={`direction-${option.id}`}
                                className={cn(
                                  'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all',
                                  checked
                                    ? 'border-navy-800 bg-navy-50/60 ring-1 ring-navy-800'
                                    : 'border-line bg-white hover:border-navy-300',
                                )}
                              >
                                <RadioGroupItem
                                  id={`direction-${option.id}`}
                                  value={option.value}
                                  className="mt-0.5"
                                />
                                <div>
                                  <p className="text-sm font-semibold text-navy-900">{option.title}</p>
                                  <p className="mt-0.5 text-xs leading-relaxed text-navy-500">
                                    {option.description}
                                  </p>
                                </div>
                              </label>
                            )
                          })}
                        </RadioGroup>
                      )}
                    />
                    {errors.direction && (
                      <p className="mt-1.5 text-xs font-medium text-rejected-fg">
                        {errors.direction.message}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="email">
                        Email <span className="text-red-600">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="ism@gmail.com"
                        className={cn('mt-1.5', errors.email && 'border-red-400')}
                        {...register('email')}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-rejected-fg">{errors.email.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="telegram">
                        Telegram <span className="text-red-600">*</span>
                      </Label>
                      <Input
                        id="telegram"
                        placeholder="@username"
                        className={cn('mt-1.5', errors.telegram && 'border-red-400')}
                        {...register('telegram')}
                      />
                      {errors.telegram && (
                        <p className="mt-1.5 text-xs font-medium text-rejected-fg">
                          {errors.telegram.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="motivation">
                        Motivatsiya <span className="text-red-600">*</span>
                      </Label>
                      <span
                        className={cn(
                          'text-xs font-medium',
                          motivation.length > 500 ? 'text-rejected-fg' : 'text-navy-400',
                        )}
                      >
                        {motivation.length} / 500
                      </span>
                    </div>
                    <Textarea
                      id="motivation"
                      rows={5}
                      placeholder="Nega tadqiqot qilmoqchisiz? Qaysi mavzu sizni qiziqtiradi?"
                      className={cn('mt-1.5', errors.motivation && 'border-red-400')}
                      {...register('motivation')}
                    />
                    {errors.motivation && (
                      <p className="mt-1.5 text-xs font-medium text-rejected-fg">
                        {errors.motivation.message}
                      </p>
                    )}
                  </div>

                  {isMinor && (
                    <div className="rounded-xl border border-pending-fg/20 bg-pending-bg/60 p-4">
                      <div className="flex items-start gap-3">
                        <Controller
                          control={control}
                          name="parentConsent"
                          render={({ field }) => (
                            <Checkbox
                              id="parentConsent"
                              checked={Boolean(field.value)}
                              onCheckedChange={(checked) => field.onChange(checked === true)}
                              className="mt-0.5"
                            />
                          )}
                        />
                        <div>
                          <Label htmlFor="parentConsent" className="cursor-pointer text-sm font-medium text-pending-fg">
                            Ota-onam (vasiyim) ariza berishimga rozilik beradi.{' '}
                            <span className="text-red-600">*</span>
                          </Label>
                          <p className="mt-1 text-xs leading-relaxed text-pending-fg/80">
                            18 yoshga to‘lmagan ishtirokchilar uchun majburiy.
                          </p>
                          {errors.parentConsent && (
                            <p className="mt-1.5 text-xs font-semibold text-rejected-fg">
                              {errors.parentConsent.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="flex items-start gap-3">
                      <Controller
                        control={control}
                        name="privacyAccepted"
                        render={({ field }) => (
                          <Checkbox
                            id="privacyAccepted"
                            checked={Boolean(field.value)}
                            onCheckedChange={(checked) => field.onChange(checked === true)}
                            className="mt-0.5"
                          />
                        )}
                      />
                      <div>
                        <Label
                          htmlFor="privacyAccepted"
                          className="cursor-pointer text-sm font-normal leading-relaxed text-navy-600"
                        >
                          <a href="#maxfiylik" className="font-semibold text-navy-900 underline underline-offset-2">
                            Maxfiylik siyosati
                          </a>{' '}
                          va shaxsiy ma’lumotlarni qayta ishlash shartlariga roziman.{' '}
                          <span className="text-red-600">*</span>
                        </Label>
                        {errors.privacyAccepted && (
                          <p className="mt-1 text-xs font-medium text-rejected-fg">
                            {errors.privacyAccepted.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl bg-navy-50 p-4 text-xs leading-relaxed text-navy-500">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" />
                    Yuborishdan oldin ma’lumotlarni tekshiring. Ariza yuborilgach, tahrirlash
                    uchun qo‘ng‘iroq qilish kerak bo‘ladi.
                  </div>

                  <Button type="submit" variant="accent" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Yuborilmoqda…' : 'Ariza yuborish'}
                    <ArrowRight />
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
