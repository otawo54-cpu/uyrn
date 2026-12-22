import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bell,
  CheckCircle2,
  Clock,
  Eye,
  Mail,
  Menu,
  Search,
  Send,
  ShieldCheck,
  UserCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { AdminSidebar, type AdminSection } from '@/components/layout/AdminSidebar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { APPLICATIONS, GROUPS, MENTORS } from '@/data/mockData'
import type { Application, ApplicationStatus } from '@/types'
import { formatDate, formatDateShort } from '@/lib/date'
import { initialsOf, roleLabel, useAuth } from '@/lib/auth'
import { cn } from '@/lib/utils'

type FilterStatus = 'all' | ApplicationStatus

const STATUS_META: Record<
  ApplicationStatus,
  { label: string; variant: 'pending' | 'approved' | 'rejected' }
> = {
  pending: { label: 'Yangi', variant: 'pending' },
  approved: { label: 'Tasdiqlangan', variant: 'approved' },
  rejected: { label: 'Rad etilgan', variant: 'rejected' },
}

const FILTER_TABS: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'Barchasi' },
  { value: 'pending', label: 'Yangi' },
  { value: 'approved', label: 'Tasdiqlangan' },
  { value: 'rejected', label: 'Rad etilgan' },
]

interface StatCardProps {
  label: string
  value: number
  hint: string
  icon: LucideIcon
  tone: 'pending' | 'approved' | 'rejected' | 'navy'
  active: boolean
  onClick: () => void
}

const TONES = {
  pending: 'bg-pending-bg text-pending-fg',
  approved: 'bg-approved-bg text-approved-fg',
  rejected: 'bg-rejected-bg text-rejected-fg',
  navy: 'bg-navy-50 text-navy-700',
}

function StatCard({ label, value, hint, icon: Icon, tone, active, onClick }: StatCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'rounded-2xl border bg-white p-5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift',
        active ? 'border-navy-800 ring-1 ring-navy-800' : 'border-line',
      )}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-navy-500">{label}</p>
        <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg', TONES[tone])}>
          <Icon className="h-[18px] w-[18px]" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-extrabold tracking-tight text-navy-900">{value}</p>
      <p className="mt-1 text-xs text-navy-400">{hint}</p>
    </button>
  )
}

export default function Admin() {
  const { user: authUser, logout } = useAuth()
  const [activeSection, setActiveSection] = useState<AdminSection>('arizalar')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [applications, setApplications] = useState<Application[]>(APPLICATIONS)
  const [filter, setFilter] = useState<FilterStatus>('all')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string>('app-2')
  const [assignGroup, setAssignGroup] = useState('')
  const [assignMentor, setAssignMentor] = useState('')
  const [notice, setNotice] = useState<string | null>(null)

  const selected = applications.find((application) => application.id === selectedId) ?? null

  useEffect(() => {
    setAssignGroup(selected?.groupId ?? '')
    setAssignMentor(selected?.mentorId ?? '')
  }, [selected?.id, selected?.groupId, selected?.mentorId])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 4000)
    return () => window.clearTimeout(timer)
  }, [notice])

  const counts = useMemo(
    () => ({
      pending: applications.filter((application) => application.status === 'pending').length,
      approved: applications.filter((application) => application.status === 'approved').length,
      rejected: applications.filter((application) => application.status === 'rejected').length,
      total: applications.length,
    }),
    [applications],
  )

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return applications.filter((application) => {
      const matchesStatus = filter === 'all' || application.status === filter
      const matchesQuery =
        !needle ||
        application.fullName.toLowerCase().includes(needle) ||
        application.email.toLowerCase().includes(needle) ||
        application.region.toLowerCase().includes(needle) ||
        application.school.toLowerCase().includes(needle)
      return matchesStatus && matchesQuery
    })
  }, [applications, filter, query])

  const updateStatus = (status: ApplicationStatus) => {
    if (!selected) return
    setApplications((items) =>
      items.map((application) =>
        application.id === selected.id
          ? {
              ...application,
              status,
              groupId: assignGroup || application.groupId,
              mentorId: assignMentor || application.mentorId,
            }
          : application,
      ),
    )
    setNotice(
      status === 'approved'
        ? `${selected.fullName} tasdiqlandi. Guruh va mentor biriktirildi.`
        : `${selected.fullName} arizasi rad etildi.`,
    )
  }

  const openDetails = (id: string) => {
    setSelectedId(id)
    window.setTimeout(() => {
      document.getElementById('ariza-tafsiloti')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 50)
  }

  return (
    <div className="min-h-screen bg-cream">
      <AdminSidebar
        active={activeSection}
        onSelect={setActiveSection}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        onLogout={() => void logout()}
        admin={
          authUser
            ? { fullName: authUser.fullName, initials: initialsOf(authUser.fullName), role: roleLabel(authUser.role) }
            : undefined
        }
      />

      <div className="lg:pl-[264px]">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 border-b border-line bg-white/90 backdrop-blur">
          <div className="flex h-full items-center justify-between gap-4 px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="rounded-lg border border-line p-2 text-navy-700 lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Menyuni ochish"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy-400">
                  Admin panel
                </p>
                <p className="text-sm font-semibold text-navy-900">Arizalar boshqaruvi</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                className="relative rounded-lg border border-line p-2 text-navy-500 transition-colors hover:text-navy-900"
                aria-label="Bildirishnomalar"
              >
                <Bell className="h-[18px] w-[18px]" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-gold-400" />
              </button>
              <div className="flex items-center gap-2 border-l border-line pl-2 sm:pl-3">
                <Avatar initials="SA" tone="gold" className="h-9 w-9" />
                <div className="hidden leading-tight sm:block">
                  <p className="text-sm font-semibold text-navy-900">Sardor Akramov</p>
                  <p className="text-xs text-navy-400">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="p-5 sm:p-8">
          {activeSection !== 'arizalar' ? (
            <Card className="mx-auto mt-10 max-w-xl p-10 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-50 text-navy-700">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <h1 className="mt-4 text-xl font-bold text-navy-900">Bo‘lim tayyorlanmoqda</h1>
              <p className="mt-2 text-sm leading-relaxed text-navy-500">
                Bu bo‘lim keyingi bosqichda backend bilan ulanadi. Hozir arizalar bo‘limi to‘liq
                ishlaydi.
              </p>
              <Button className="mt-5" onClick={() => setActiveSection('arizalar')}>
                Arizalarga qaytish
              </Button>
            </Card>
          ) : (
            <>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                    Arizalar
                  </h1>
                  <p className="mt-1 text-sm text-navy-500">
                    Yangi arizalarni ko‘rib chiqing, guruh va mentor biriktiring.
                  </p>
                </div>
                <div className="hidden items-center gap-2 text-xs text-navy-400 sm:flex">
                  <Clock className="h-4 w-4" />
                  Oxirgi yangilanish: bugun, 09:24
                </div>
              </div>

              {/* Stats */}
              <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
                <StatCard
                  label="Yangi"
                  value={counts.pending}
                  hint="Ko‘rib chiqish kerak"
                  icon={Clock}
                  tone="pending"
                  active={filter === 'pending'}
                  onClick={() => setFilter('pending')}
                />
                <StatCard
                  label="Tasdiqlangan"
                  value={counts.approved}
                  hint="Guruhga biriktirilgan"
                  icon={UserCheck}
                  tone="approved"
                  active={filter === 'approved'}
                  onClick={() => setFilter('approved')}
                />
                <StatCard
                  label="Rad etilgan"
                  value={counts.rejected}
                  hint="Sabab yozilgan"
                  icon={XCircle}
                  tone="rejected"
                  active={filter === 'rejected'}
                  onClick={() => setFilter('rejected')}
                />
                <StatCard
                  label="Jami"
                  value={counts.total}
                  hint="Barcha arizalar"
                  icon={Users}
                  tone="navy"
                  active={filter === 'all'}
                  onClick={() => setFilter('all')}
                />
              </div>

              {/* Search + tabs */}
              <Card className="mt-6 overflow-hidden">
                <div className="flex flex-col gap-4 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative w-full sm:max-w-xs">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
                    <Input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Ism, email, viloyat yoki maktab…"
                      className="pl-10 pr-9"
                      aria-label="Arizalarni qidirish"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-navy-400 hover:bg-navy-50 hover:text-navy-700"
                        aria-label="Qidiruvni tozalash"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-xl bg-navy-50 p-1">
                    {FILTER_TABS.map((tab) => {
                      const count =
                        tab.value === 'all' ? counts.total : counts[tab.value as ApplicationStatus]
                      return (
                        <button
                          key={tab.value}
                          type="button"
                          onClick={() => setFilter(tab.value)}
                          aria-pressed={filter === tab.value}
                          className={cn(
                            'inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all',
                            filter === tab.value
                              ? 'bg-white text-navy-900 shadow-sm'
                              : 'text-navy-500 hover:text-navy-800',
                          )}
                        >
                          {tab.label}
                          <span
                            className={cn(
                              'rounded-full px-1.5 py-0.5 text-[10px] font-bold',
                              filter === tab.value
                                ? 'bg-navy-100 text-navy-700'
                                : 'bg-white/70 text-navy-400',
                            )}
                          >
                            {count}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow className="bg-cream/50 hover:bg-cream/50">
                      <TableHead>Abituriyent</TableHead>
                      <TableHead>Yo‘nalish</TableHead>
                      <TableHead>Viloyat</TableHead>
                      <TableHead>Sana</TableHead>
                      <TableHead>Holat</TableHead>
                      <TableHead className="text-right">Amallar</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.length === 0 ? (
                      <TableRow className="hover:bg-transparent">
                        <TableCell colSpan={6} className="py-14 text-center">
                          <p className="text-sm font-semibold text-navy-700">Ariza topilmadi</p>
                          <p className="mt-1 text-xs text-navy-400">
                            Qidiruvni o‘zgartiring yoki filtrni tozalang.
                          </p>
                          <Button
                            size="sm"
                            variant="outline"
                            className="mt-4"
                            onClick={() => {
                              setQuery('')
                              setFilter('all')
                            }}
                          >
                            Filtrlarni tozalash
                          </Button>
                        </TableCell>
                      </TableRow>
                    ) : (
                      filtered.map((application) => {
                        const status = STATUS_META[application.status]
                        return (
                          <TableRow
                            key={application.id}
                            className={cn(selected?.id === application.id && 'bg-gold-50/40')}
                          >
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar initials={application.initials} className="h-9 w-9" />
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-navy-900">
                                    {application.fullName}
                                  </p>
                                  <p className="truncate text-xs text-navy-400">{application.email}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm text-navy-600">{application.direction}</span>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm text-navy-600">{application.region}</span>
                            </TableCell>
                            <TableCell className="whitespace-nowrap text-sm text-navy-500">
                              {formatDateShort(application.appliedAt)}
                            </TableCell>
                            <TableCell>
                              <Badge variant={status.variant}>{status.label}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => openDetails(application.id)}
                              >
                                <Eye />
                                Ko‘rish
                              </Button>
                            </TableCell>
                          </TableRow>
                        )
                      })
                    )}
                  </TableBody>
                </Table>

                <div className="flex flex-col gap-2 border-t border-line px-4 py-3 text-xs text-navy-400 sm:flex-row sm:items-center sm:justify-between">
                  <span>
                    {filtered.length} ta ariza ko‘rsatilmoqda · jami {applications.length} ta
                  </span>
                  <span>1-sahifa / 1</span>
                </div>
              </Card>

              {notice && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-approved-fg/20 bg-approved-bg px-4 py-3 text-sm font-medium text-approved-fg"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {notice}
                  <button
                    type="button"
                    onClick={() => setNotice(null)}
                    className="ml-auto rounded p-1 hover:bg-black/5"
                    aria-label="Xabarni yopish"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* Details */}
              {selected ? (
                <Card id="ariza-tafsiloti" className="mt-6 scroll-mt-24">
                  <CardHeader className="flex-row items-start justify-between gap-4 border-b border-line">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-400">
                        Tanlangan ariza
                      </p>
                      <CardTitle className="mt-1 text-lg">{selected.fullName}</CardTitle>
                      <p className="mt-1 text-xs text-navy-400">
                        Ariza № {selected.id.toUpperCase()} · {formatDate(selected.appliedAt)}
                      </p>
                    </div>
                    <Badge variant={STATUS_META[selected.status].variant} className="shrink-0">
                      {STATUS_META[selected.status].label}
                    </Badge>
                  </CardHeader>

                  <CardContent className="p-6">
                    <div className="grid gap-8 xl:grid-cols-[1.4fr_0.9fr]">
                      {/* Applicant info */}
                      <div>
                        <div className="flex items-center gap-4">
                          <Avatar
                            initials={selected.initials}
                            tone="navy"
                            className="h-14 w-14 text-base"
                          />
                          <div>
                            <p className="text-base font-bold text-navy-900">{selected.fullName}</p>
                            <p className="text-sm text-navy-500">
                              {selected.direction} · {selected.age} yosh
                            </p>
                          </div>
                        </div>

                        <dl className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                          <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-navy-400">
                              Viloyat / tuman
                            </dt>
                            <dd className="mt-1 text-sm font-medium text-navy-800">
                              {selected.region}, {selected.city}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-navy-400">
                              Maktab yoki universitet
                            </dt>
                            <dd className="mt-1 text-sm font-medium text-navy-800">
                              {selected.school}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-navy-400">
                              Email
                            </dt>
                            <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-navy-800">
                              <Mail className="h-3.5 w-3.5 text-navy-300" />
                              <span className="break-all">{selected.email}</span>
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-navy-400">
                              Telegram
                            </dt>
                            <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-navy-800">
                              <Send className="h-3.5 w-3.5 text-navy-300" />
                              <a
                                href={`https://t.me/${selected.telegram.replace('@', '')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="hover:text-gold-600"
                              >
                                {selected.telegram}
                              </a>
                            </dd>
                          </div>
                        </dl>

                        <div className="mt-6">
                          <p className="text-xs font-medium uppercase tracking-wide text-navy-400">
                            Motivatsiya
                          </p>
                          <blockquote className="mt-2 rounded-xl border border-line bg-cream/60 p-4 text-sm leading-relaxed text-navy-700">
                            “{selected.motivation}”
                          </blockquote>
                        </div>

                        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                          <div
                            className={cn(
                              'flex flex-1 items-start gap-2.5 rounded-xl p-3.5',
                              selected.parentConsent
                                ? 'bg-approved-bg/60 text-approved-fg'
                                : 'bg-rejected-bg/60 text-rejected-fg',
                            )}
                          >
                            {selected.parentConsent ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                            ) : (
                              <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                            )}
                            <div>
                              <p className="text-xs font-semibold">Ota-ona roziligi</p>
                              <p className="text-xs opacity-80">
                                {selected.parentConsent
                                  ? 'Rozilik tasdiqlangan'
                                  : 'Rozilik berilmagan'}
                              </p>
                            </div>
                          </div>
                          <div
                            className={cn(
                              'flex flex-1 items-start gap-2.5 rounded-xl p-3.5',
                              selected.privacyAccepted
                                ? 'bg-approved-bg/60 text-approved-fg'
                                : 'bg-rejected-bg/60 text-rejected-fg',
                            )}
                          >
                            {selected.privacyAccepted ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                            ) : (
                              <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                            )}
                            <div>
                              <p className="text-xs font-semibold">Maxfiylik roziligi</p>
                              <p className="text-xs opacity-80">
                                {selected.privacyAccepted
                                  ? 'Shartlarga rozilik bergan'
                                  : 'Rozilik berilmagan'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Decision panel */}
                      <div className="rounded-2xl border border-line bg-cream/60 p-5">
                        <h3 className="text-sm font-bold text-navy-900">Qaror qabul qilish</h3>
                        <p className="mt-1 text-xs leading-relaxed text-navy-400">
                          Tasdiqlashdan oldin guruh va mentorni tanlang.
                        </p>

                        <div className="mt-4 space-y-4">
                          <div>
                            <Label className="text-xs">Guruhga biriktirish</Label>
                            <Select
                              value={assignGroup || undefined}
                              onValueChange={setAssignGroup}
                            >
                              <SelectTrigger className="mt-1.5 bg-white">
                                <SelectValue placeholder="Guruhni tanlang" />
                              </SelectTrigger>
                              <SelectContent>
                                {GROUPS.map((group) => (
                                  <SelectItem key={group.id} value={group.id}>
                                    {group.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label className="text-xs">Mentor</Label>
                            <Select
                              value={assignMentor || undefined}
                              onValueChange={setAssignMentor}
                            >
                              <SelectTrigger className="mt-1.5 bg-white">
                                <SelectValue placeholder="Mentorni tanlang" />
                              </SelectTrigger>
                              <SelectContent>
                                {MENTORS.map((mentor) => (
                                  <SelectItem key={mentor.id} value={mentor.id}>
                                    {mentor.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="mt-5 rounded-xl border border-line bg-white p-3.5">
                          <p className="text-xs font-semibold text-navy-800">Biriktirish holati</p>
                          <p className="mt-1 text-xs text-navy-400">
                            Guruh:{' '}
                            <span className="font-medium text-navy-700">
                              {assignGroup
                                ? (GROUPS.find((group) => group.id === assignGroup)?.name ?? '—')
                                : 'Tanlanmagan'}
                            </span>
                          </p>
                          <p className="mt-0.5 text-xs text-navy-400">
                            Mentor:{' '}
                            <span className="font-medium text-navy-700">
                              {assignMentor
                                ? (MENTORS.find((mentor) => mentor.id === assignMentor)?.name ?? '—')
                                : 'Tanlanmagan'}
                            </span>
                          </p>
                        </div>

                        {!assignGroup || !assignMentor ? (
                          <p className="mt-3 text-xs font-medium text-pending-fg">
                            Guruh va mentor tanlanmasa, biriktirish bo‘sh qoladi.
                          </p>
                        ) : null}

                        <div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                          <Button variant="success" onClick={() => updateStatus('approved')}>
                            <CheckCircle2 />
                            Tasdiqlash
                          </Button>
                          <Button variant="danger" onClick={() => updateStatus('rejected')}>
                            <XCircle />
                            Rad etish
                          </Button>
                        </div>

                        <Button asChild variant="ghost" size="sm" className="mt-2 w-full text-navy-500">
                          <Link to="/login">Talaba kabinetini ko‘rish</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : null}
            </>
          )}
        </main>
      </div>
    </div>
  )
}
