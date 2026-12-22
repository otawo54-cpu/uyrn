import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  FileText,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Upload,
  UserRound,
} from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Checkbox } from '@/components/ui/checkbox'
import {
  CURRENT_MEMBER,
  MEMBER_CHECKLIST,
  MEMBER_GROUP_MEMBERS,
  MEMBER_MENTOR,
  MY_PUBLICATIONS,
  MY_SUBMISSIONS,
} from '@/data/mockData'
import { formatDate, formatToday } from '@/lib/date'
import { toHeaderUser, useAuth } from '@/lib/auth'
import { cn } from '@/lib/utils'

const MEMBER_NAV = [
  { label: 'Kabinet', to: '/member' },
  { label: 'Tadqiqotlar', to: '/member#tadqiqot' },
  { label: 'Nashrlar', to: '/member#nashrlar' },
]

export default function Member() {
  const { user: authUser, logout } = useAuth()
  const member = toHeaderUser(CURRENT_MEMBER, authUser)
  const mentor = MEMBER_MENTOR
  const group = MEMBER_GROUP_MEMBERS
  const currentProject = MY_SUBMISSIONS[0]
  const progress = Math.round((4 / 10) * 100)

  const [checklist, setChecklist] = useState(MEMBER_CHECKLIST)
  const [uploadedFile, setUploadedFile] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const doneCount = checklist.filter((item) => item.done).length

  const toggleChecklist = (id: string) => {
    setChecklist((items) =>
      items.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header user={member} appNav={MEMBER_NAV} onLogout={() => void logout()} />

      <main className="flex-1 py-8 sm:py-10">
        <div className="container-page">
          {/* Welcome */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-navy-400">
                {formatToday()}
              </p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                Xush kelibsiz, Dilnoza!
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge variant="approved">
                  <span className="h-1.5 w-1.5 rounded-full bg-approved-fg" />
                  Faol a’zo
                </Badge>
                <Badge variant="gold">{member.direction}</Badge>
                <span className="text-xs text-navy-400">
                  {member.region} · A’zo: {formatDate(member.joinedAt)}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="outline" size="sm">
                <Link to="/member#nashrlar">
                  Nashrlarim
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="accent" size="sm">
                <Link to="/member#tadqiqot">
                  Tadqiqotni ochish
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.45fr_1fr]">
            {/* LEFT */}
            <div className="space-y-6">
              {/* My research */}
              <Card id="tadqiqot" className="scroll-mt-24 overflow-hidden">
                <CardHeader className="flex-row items-start justify-between gap-4 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-400">
                      Mening tadqiqotim
                    </p>
                    <CardTitle className="mt-1.5 text-lg">{currentProject.title}</CardTitle>
                    <p className="mt-1 text-sm text-navy-400">{currentProject.groupName}</p>
                  </div>
                  <Badge variant="pending" className="shrink-0">
                    Mentor ko‘rigida
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="rounded-xl border border-line bg-cream/60 p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-navy-800">Jarayon</span>
                      <span className="font-bold text-navy-900">4-hafta / 10</span>
                    </div>
                    <Progress value={progress} className="mt-3 h-2.5 bg-navy-100" />
                    <div className="mt-2 flex items-center justify-between text-xs text-navy-400">
                      <span>40% yakunlandi</span>
                      <span>Qoralama yangilangan: {formatDate(currentProject.updatedAt)}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <Button className="flex-1">
                      <FileText />
                      Qoralamani ochish
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload />
                      Fayl yuklash
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      accept=".pdf,.doc,.docx"
                      onChange={(event) => {
                        const file = event.target.files?.[0]
                        if (file) setUploadedFile(file.name)
                      }}
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-navy-400">
                    {uploadedFile
                      ? `Yuklandi: ${uploadedFile} (mentoringizga yuborildi)`
                      : 'PDF yoki DOCX. Maksimal hajm — 10 MB.'}
                  </p>
                </CardContent>
              </Card>

              {/* Next steps */}
              <Card>
                <CardHeader className="flex-row items-center justify-between pb-3">
                  <CardTitle>Keyingi qadamlar</CardTitle>
                  <span className="text-xs font-semibold text-navy-400">
                    {doneCount}/{checklist.length} bajarildi
                  </span>
                </CardHeader>
                <CardContent>
                  <ul className="divide-y divide-line">
                    {checklist.map((item) => (
                      <li key={item.id} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                        <Checkbox
                          id={item.id}
                          checked={item.done}
                          onCheckedChange={() => toggleChecklist(item.id)}
                          className="mt-0.5"
                        />
                        <label htmlFor={item.id} className="flex-1 cursor-pointer">
                          <span
                            className={cn(
                              'block text-sm font-semibold transition-colors',
                              item.done ? 'text-navy-400 line-through' : 'text-navy-800',
                            )}
                          >
                            {item.label}
                          </span>
                          {item.description && (
                            <span className="mt-0.5 block text-xs leading-relaxed text-navy-400">
                              {item.description}
                            </span>
                          )}
                        </label>
                        {item.done && (
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-approved-bg text-approved-fg">
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* My publications */}
              <Card id="nashrlar" className="scroll-mt-24">
                <CardHeader className="flex-row items-center justify-between pb-3">
                  <CardTitle>Mening nashrlarim</CardTitle>
                  <Button variant="ghost" size="sm">
                    Barchasi
                    <ArrowUpRight />
                  </Button>
                </CardHeader>
                <CardContent>
                  <ul className="divide-y divide-line">
                    {MY_PUBLICATIONS.map((publication) => (
                      <li
                        key={publication.id}
                        className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
                      >
                        <div>
                          <p className="text-sm font-semibold leading-snug text-navy-900">
                            {publication.title}
                          </p>
                          <p className="mt-1 text-xs text-navy-400">
                            {publication.journal} · {formatDate(publication.publishedAt)}
                          </p>
                        </div>
                        <Badge
                          variant={publication.status === 'published' ? 'approved' : 'pending'}
                          className="w-fit shrink-0"
                        >
                          {publication.status === 'published' ? 'Nashr etilgan' : 'Ko‘rib chiqilmoqda'}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* RIGHT */}
            <aside className="space-y-6">
              {/* Profile */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <Avatar
                      initials={member.initials}
                      tone="navy"
                      className="h-14 w-14 text-base"
                    />
                    <div className="min-w-0">
                      <h2 className="truncate text-base font-bold text-navy-900">{member.fullName}</h2>
                      <p className="text-sm text-navy-500">{member.direction}</p>
                    </div>
                  </div>
                  {member.bio && (
                    <p className="mt-4 text-sm leading-relaxed text-navy-500">{member.bio}</p>
                  )}
                  <div className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
                    <div className="flex items-start gap-2.5 text-navy-600">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" />
                      <span className="break-all">{member.email}</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-navy-600">
                      <Send className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" />
                      <a
                        href={`https://t.me/${member.telegram.replace('@', '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-navy-900"
                      >
                        {member.telegram}
                      </a>
                    </div>
                    <div className="flex items-start gap-2.5 text-navy-600">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" />
                      {member.region}
                    </div>
                    <div className="flex items-start gap-2.5 text-navy-600">
                      <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" />
                      A’zo bo‘lgan sana: {formatDate(member.joinedAt)}
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="mt-5 w-full">
                    Profilni tahrirlash
                  </Button>
                </CardContent>
              </Card>

              {/* Mentor */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Mentoringiz</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <Avatar initials={mentor.initials} tone="gold" className="h-12 w-12 text-sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-navy-900">{mentor.name}</p>
                      <p className="text-xs leading-relaxed text-navy-400">{mentor.title}</p>
                    </div>
                  </div>
                  <div className="mt-4 rounded-xl bg-navy-50 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-navy-700">
                      <CalendarDays className="h-4 w-4 text-gold-600" />
                      Keyingi uchrashuv
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-navy-900">
                      24-dekabr, 18:00
                    </p>
                    <p className="text-xs text-navy-400">“Metodologiya ko‘rigi” · Online</p>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" className="flex-1">
                      <MessageSquare />
                      Xabar yozish
                    </Button>
                    <Button asChild size="sm" variant="outline" className="flex-1">
                      <a href="https://t.me/nodira_y" target="_blank" rel="noreferrer">
                        Telegram
                        <ArrowUpRight />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Group */}
              <Card>
                <CardHeader className="flex-row items-center justify-between pb-3">
                  <CardTitle>Tadqiqot guruhi</CardTitle>
                  <Badge variant="outline">{group.length} a’zo</Badge>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {group.map((person) => (
                      <li key={person.id} className="flex items-center gap-3">
                        <Avatar initials={person.initials} className="h-9 w-9" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-navy-800">{person.name}</p>
                          <p className="text-xs text-navy-400">{person.role}</p>
                        </div>
                        {person.id === 'gm-1' && (
                          <Badge variant="gold" className="shrink-0">
                            Siz
                          </Badge>
                        )}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" size="sm" className="mt-4 w-full">
                    <a href="https://t.me/uyrn_econ_03" target="_blank" rel="noreferrer">
                      <Send />
                      Telegram chatga o‘tish
                      <ArrowUpRight />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
