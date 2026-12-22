import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  MessageSquare,
  Send,
  UsersRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  CURRENT_MENTOR,
  DRAFTS_FOR_FEEDBACK,
  MENTOR_GROUPS,
  MENTOR_GUIDELINES,
  MENTOR_MEETINGS,
} from '@/data/mockData'
import type { DraftFeedback, User } from '@/types'
import { toHeaderUser, useAuth } from '@/lib/auth'
import { cn } from '@/lib/utils'

const MENTOR_NAV = [
  { label: 'Kabinet', to: '/mentor' },
  { label: 'Guruhlar', to: '/mentor#guruhlar' },
  { label: 'Qoralamalar', to: '/mentor#qoralamalar' },
]

const MENTOR_USER: User = {
  id: 'mnt-current',
  fullName: CURRENT_MENTOR.name,
  email: CURRENT_MENTOR.email,
  role: 'mentor',
  direction: 'Iqtisodiyot',
  region: 'Toshkent shahri',
  initials: CURRENT_MENTOR.initials,
  joinedAt: '2025-09-01',
  telegram: CURRENT_MENTOR.telegram,
}

const feedbackSchema = z.object({
  group: z.string().min(1, 'Guruhni tanlang.'),
  message: z
    .string()
    .min(10, 'Kamida 10 belgi yozing.')
    .max(400, '400 belgidan oshmasin.'),
})

type FeedbackValues = z.infer<typeof feedbackSchema>

interface StatCardProps {
  label: string
  value: string
  hint: string
  icon: LucideIcon
  highlight?: boolean
}

function StatCard({ label, value, hint, icon: Icon, highlight }: StatCardProps) {
  return (
    <Card className={cn(highlight && 'border-gold-300 bg-gold-50/50')}>
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-navy-500">{label}</p>
          <span
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-lg',
              highlight ? 'bg-gold-100 text-gold-700' : 'bg-navy-50 text-navy-600',
            )}
          >
            <Icon className="h-[18px] w-[18px]" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-extrabold tracking-tight text-navy-900">{value}</p>
        <p className="mt-1 text-xs text-navy-400">{hint}</p>
      </CardContent>
    </Card>
  )
}

export default function Mentor() {
  const { user: authUser, logout } = useAuth()
  const mentorUser = toHeaderUser(MENTOR_USER, authUser)
  const [selectedDraft, setSelectedDraft] = useState<DraftFeedback | null>(null)
  const [draftFeedback, setDraftFeedback] = useState('')
  const [answeredIds, setAnsweredIds] = useState<string[]>([])
  const [quickSent, setQuickSent] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FeedbackValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: { group: '', message: '' },
  })

  const pendingDrafts = DRAFTS_FOR_FEEDBACK.filter((draft) => !answeredIds.includes(draft.id))

  const submitDraftFeedback = () => {
    if (!selectedDraft || draftFeedback.trim().length < 5) return
    setAnsweredIds((ids) => [...ids, selectedDraft.id])
    setSelectedDraft(null)
    setDraftFeedback('')
  }

  const onSubmitQuick = async (values: FeedbackValues) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    console.info('Tezkor fikr:', values)
    setQuickSent(true)
    reset()
    window.setTimeout(() => setQuickSent(false), 4000)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header user={mentorUser} appNav={MENTOR_NAV} onLogout={() => void logout()} />

      <main className="flex-1 py-8 sm:py-10">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-navy-400">Mentor kabineti</p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                Salom, {CURRENT_MENTOR.name.split(' ')[1]}!
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge variant="navy">Mentor</Badge>
                <Badge variant="gold">Iqtisodiyot yo‘nalishi</Badge>
                <span className="text-xs text-navy-400">3 ta faol guruh</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <CalendarDays />
              Uchrashuvlar taqvimi
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <StatCard
              label="Mening guruhlarim"
              value={`${MENTOR_GROUPS.length} ta`}
              hint="2 ta guruh faol, 1 ta yangi"
              icon={UsersRound}
            />
            <StatCard
              label="Fikr kutayotgan qoralamalar"
              value={`${pendingDrafts.length} ta`}
              hint="48 soat ichida javob bering"
              icon={FileText}
              highlight
            />
            <StatCard
              label="Keyingi uchrashuv"
              value="24-dekabr"
              hint="18:00 · Bozor va bandlik — 3-guruh"
              icon={CalendarDays}
            />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.45fr_1fr]">
            {/* LEFT */}
            <div className="space-y-6">
              <Card id="guruhlar" className="scroll-mt-24">
                <CardHeader className="flex-row items-center justify-between pb-3">
                  <CardTitle>Mening guruhlarim</CardTitle>
                  <Badge variant="outline">{MENTOR_GROUPS.length} ta guruh</Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  {MENTOR_GROUPS.map((group) => {
                    const percent = Math.round((group.currentWeek / group.totalWeeks) * 100)
                    return (
                      <div
                        key={group.id}
                        className="rounded-xl border border-line bg-cream/50 p-4 transition-colors hover:border-navy-200 hover:bg-white"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-bold text-navy-900">{group.name}</p>
                            <p className="mt-0.5 text-xs text-navy-400">{group.direction}</p>
                          </div>
                          <Badge variant="gold">{group.memberCount} a’zo</Badge>
                        </div>
                        <div className="mt-3 flex items-center justify-between text-xs text-navy-500">
                          <span>
                            {group.currentWeek}-hafta / {group.totalWeeks}
                          </span>
                          <span>{percent}%</span>
                        </div>
                        <Progress value={percent} className="mt-1.5 h-1.5 bg-navy-100" />
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-navy-400">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" />
                            {group.nextMeeting}
                          </span>
                          <button
                            type="button"
                            className="inline-flex items-center gap-1 font-semibold text-navy-800 hover:text-gold-600"
                          >
                            Guruhni ochish
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              <Card id="qoralamalar" className="scroll-mt-24">
                <CardHeader className="flex-row items-center justify-between pb-3">
                  <CardTitle>Fikr kutayotgan qoralamalar</CardTitle>
                  <Badge variant={pendingDrafts.length > 0 ? 'pending' : 'approved'}>
                    {pendingDrafts.length} ta
                  </Badge>
                </CardHeader>
                <CardContent>
                  {pendingDrafts.length === 0 ? (
                    <div className="flex items-center gap-3 rounded-xl bg-approved-bg/60 p-4 text-sm text-approved-fg">
                      <CheckCircle2 className="h-5 w-5" />
                      Barcha qoralamalarga fikr yozdingiz. Ajoyib!
                    </div>
                  ) : (
                    <ul className="divide-y divide-line">
                      {pendingDrafts.map((draft) => (
                        <li key={draft.id} className="py-4 first:pt-0 last:pb-0">
                          <div className="flex items-start gap-3">
                            <Avatar initials={draft.initials} className="h-9 w-9" />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                <p className="text-sm font-semibold text-navy-900">
                                  {draft.studentName}
                                </p>
                                <span className="text-xs text-navy-400">{draft.group}</span>
                              </div>
                              <p className="mt-1 text-sm font-medium leading-snug text-navy-700">
                                {draft.title}
                              </p>
                              <p className="mt-1 line-clamp-1 text-xs text-navy-400">
                                {draft.excerpt}
                              </p>
                              <div className="mt-2.5 flex items-center justify-between gap-3">
                                <span className="text-xs text-navy-400">{draft.submittedAt}</span>
                                <Button
                                  size="sm"
                                  variant="accent"
                                  onClick={() => {
                                    setSelectedDraft(draft)
                                    setDraftFeedback('')
                                  }}
                                >
                                  <MessageSquare />
                                  Fikr yozish
                                </Button>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* RIGHT */}
            <aside className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Keyingi uchrashuvlar</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {MENTOR_MEETINGS.map((meeting) => (
                      <li key={meeting.id} className="flex gap-3 rounded-xl border border-line p-3.5">
                        <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-navy-800 text-white">
                          <span className="text-[10px] font-medium uppercase leading-none text-navy-200">
                            dek
                          </span>
                          <span className="mt-0.5 text-base font-bold leading-none">
                            {meeting.date.split('-')[0]}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold leading-snug text-navy-900">
                            {meeting.title}
                          </p>
                          <p className="mt-0.5 text-xs text-navy-400">{meeting.group}</p>
                          <p className="mt-1 text-xs font-medium text-navy-500">
                            {meeting.time} · {meeting.mode}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Tezkor fikr</CardTitle>
                  <p className="text-xs text-navy-400">
                    Guruhga qisqa eslatma yoki umumiy fikr yuboring.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit(onSubmitQuick)} noValidate className="space-y-4">
                    <div>
                      <Label htmlFor="quick-group">Guruh</Label>
                      <Controller
                        control={control}
                        name="group"
                        render={({ field }) => (
                          <Select value={field.value || undefined} onValueChange={field.onChange}>
                            <SelectTrigger
                              id="quick-group"
                              className={cn('mt-1.5', errors.group && 'border-red-400')}
                            >
                              <SelectValue placeholder="Guruhni tanlang" />
                            </SelectTrigger>
                            <SelectContent>
                              {MENTOR_GROUPS.map((group) => (
                                <SelectItem key={group.id} value={group.name}>
                                  {group.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.group && (
                        <p className="mt-1.5 text-xs font-medium text-rejected-fg">
                          {errors.group.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="quick-message">Fikr matni</Label>
                      <Textarea
                        id="quick-message"
                        rows={3}
                        placeholder="Masalan: ertangi uchrashuvga metodologiya bo‘limini olib keling."
                        className={cn('mt-1.5', errors.message && 'border-red-400')}
                        {...register('message')}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs font-medium text-rejected-fg">
                          {errors.message.message}
                        </p>
                      )}
                    </div>
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      <Send />
                      {isSubmitting ? 'Yuborilmoqda…' : 'Yuborish'}
                    </Button>
                    {quickSent && (
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-approved-fg">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Fikr guruhga yuborildi.
                      </p>
                    )}
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-gold-500" />
                    Mentor yo‘riqnomasi
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3">
                    {MENTOR_GUIDELINES.map((rule, index) => (
                      <li key={rule} className="flex gap-3 text-sm leading-relaxed text-navy-600">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50 text-[11px] font-bold text-navy-700">
                          {index + 1}
                        </span>
                        {rule}
                      </li>
                    ))}
                  </ol>
                  <Button variant="ghost" size="sm" className="mt-3 w-full justify-start px-0 text-navy-800">
                    To‘liq qo‘llanmani ochish
                    <ArrowRight />
                  </Button>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </main>

      <Dialog open={Boolean(selectedDraft)} onOpenChange={(open) => !open && setSelectedDraft(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Qoralamaga fikr yozish</DialogTitle>
            <DialogDescription>
              {selectedDraft?.studentName} · {selectedDraft?.group}
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-xl bg-navy-50 p-3.5">
            <p className="text-sm font-semibold leading-snug text-navy-900">
              {selectedDraft?.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-navy-500">{selectedDraft?.excerpt}</p>
          </div>
          <div>
            <Label htmlFor="draft-feedback">Fikringiz</Label>
            <Textarea
              id="draft-feedback"
              rows={5}
              placeholder="Kuchli tomonlar, aniq takliflar va keyingi qadam…"
              value={draftFeedback}
              onChange={(event) => setDraftFeedback(event.target.value)}
              className="mt-1.5"
            />
            <p className="mt-1 text-xs text-navy-400">{draftFeedback.length} / 500 belgi</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedDraft(null)}>
              Bekor qilish
            </Button>
            <Button
              variant="accent"
              onClick={submitDraftFeedback}
              disabled={draftFeedback.trim().length < 5}
            >
              <Send />
              Fikrni yuborish
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}
