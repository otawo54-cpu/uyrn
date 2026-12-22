import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Globe2,
  GraduationCap,
  Landmark,
  Quote,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar } from '@/components/ui/avatar'
import { DIRECTION_OPTIONS, PUBLICATIONS, VOLUNTEER_STEPS } from '@/data/mockData'
import { formatDate } from '@/lib/date'

const DIRECTION_ICONS = {
  trending: TrendingUp,
  globe: Globe2,
  landmark: Landmark,
} as const

const STATS = [
  { value: '500+', label: 'Yosh tadqiqotchi' },
  { value: '14', label: 'Viloyat qamrovi' },
  { value: '48', label: 'Nashr etilgan tadqiqot' },
  { value: '32', label: 'Mentor va ekspert' },
]

const MENTORS_TEAM = [
  {
    initials: 'NY',
    name: 'Dr. Nodira Yuldasheva',
    role: 'Iqtisodiyot yo‘nalishi mentori',
    org: 'TDIU, katta ilmiy xodim',
  },
  {
    initials: 'AR',
    name: 'Dr. Akmal Rasulov',
    role: 'Xalqaro munosabatlar mentori',
    org: 'Xalqaro munosabatlar instituti',
  },
  {
    initials: 'SM',
    name: 'Dr. Sevara Mirzayeva',
    role: 'Jamoat siyosati mentori',
    org: 'Siyosatshunoslik tadqiqot markazi',
  },
]

const MISSION_POINTS = [
  'Har bir guruhda 4–6 nafar ishtirokchi va bitta mentor',
  '10 haftalik amaliy tadqiqot dasturi',
  'Har hafta yozma fikr-mulohaza va jonli uchrashuv',
  'Yakunda haqiqiy nashr yoki siyosat taklifi',
]

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-grid-light [mask-image:linear-gradient(to_bottom,black_10%,transparent_90%)]" />
          <div className="container-page relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-24">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-navy-600 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-500" />
                </span>
                2026-yil bahor to‘plami uchun arizalar ochiq
              </div>

              <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-navy-900 sm:text-6xl xl:text-[4.4rem]">
                Tadqiq qiling.
                <br />
                Nashr eting.
                <br />
                <span className="relative inline-block">
                  O‘zgartiring.
                  <svg
                    className="absolute -bottom-2 left-0 h-3 w-full text-gold-400"
                    viewBox="0 0 300 12"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 9C60 3 140 2 297 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-navy-500 sm:text-lg">
                UYRN — O‘zbekiston yoshlari tadqiqot tarmog‘i. Maktab o‘quvchilari va talabalarni
                mentorlar bilan birlashtirib, ularning g‘oyalarini jiddiy tadqiqotga va nashrga
                aylantiramiz.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="accent" size="lg" className="group">
                  <Link to="/apply">
                    Qo‘shilish
                    <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/login">Kirish</Link>
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-navy-500">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gold-500" />
                  Ariza ko‘rib chiqilishi — 5 ish kuni
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold-500" />
                  Ishtirok to‘liq bepul
                </span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative animate-fade-up [animation-delay:120ms]">
              <div className="absolute -right-10 -top-10 hidden h-48 w-48 rounded-full bg-gold-300/40 blur-3xl sm:block" />
              <div className="relative overflow-hidden rounded-3xl bg-navy-800 p-6 text-white shadow-lift sm:p-8">
                <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-70" />
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold-400/15 blur-2xl" />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant="gold" className="bg-gold-400 text-navy-900">
                      <Sparkles className="h-3 w-3" />
                      Jonli loyiha
                    </Badge>
                    <span className="text-xs font-medium text-navy-300">3-guruh · 2026</span>
                  </div>

                  <h2 className="mt-5 text-2xl font-bold leading-snug tracking-tight sm:text-[1.7rem]">
                    Yoshlar bandligi: raqamli platformalar tahlili
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-navy-200">
                    Toshkent shahridagi 3 ta tuman bo‘yicha maydon tadqiqoti.
                  </p>

                  <div className="mt-7 grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-navy-300">
                        Bosqich
                      </p>
                      <p className="mt-1 text-lg font-bold text-white">
                        4<span className="text-sm font-medium text-navy-300">/10 hafta</span>
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-navy-300">
                        Jamoa
                      </p>
                      <p className="mt-1 text-lg font-bold text-white">
                        5<span className="text-sm font-medium text-navy-300"> a’zo</span>
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-navy-300">
                        Yo‘nalish
                      </p>
                      <p className="mt-1 truncate text-sm font-bold text-gold-300">Iqtisodiyot</p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl bg-white p-5 text-navy-800 shadow-lg">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-navy-500">Qoralamalar topshirilishi</span>
                      <span className="text-navy-900">4-hafta / 10</span>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-navy-100">
                      <div className="h-full w-[40%] rounded-full bg-gold-400" />
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar initials="DK" className="h-8 w-8" />
                        <div className="leading-tight">
                          <p className="text-xs font-semibold text-navy-900">Dilnoza Karimova</p>
                          <p className="text-[11px] text-navy-400">Guruh rahbari</p>
                        </div>
                      </div>
                      <div className="hidden items-center gap-1.5 rounded-lg bg-navy-50 px-2.5 py-1.5 text-[11px] font-semibold text-navy-600 sm:flex">
                        <GraduationCap className="h-3.5 w-3.5 text-gold-500" />
                        Dr. N. Yuldasheva
                      </div>
                    </div>
                  </div>

                  <div className="relative mt-5 flex items-start gap-3 rounded-xl border border-gold-400/25 bg-gold-400/10 p-4">
                    <Quote className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                    <p className="text-xs leading-relaxed text-navy-100 sm:text-sm">
                      “Birinchi marta o‘z tadqiqotimni mentor bilan yakunladim. Endi ma’lumotga
                      asoslanib gapiryapman.”
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="border-y border-line bg-white">
          <div className="container-page grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-2 text-center lg:border-r lg:border-line lg:last:border-r-0">
                <p className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-navy-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HAQIDA */}
        <section id="haqida" className="scroll-mt-24 py-20 sm:py-24">
          <div className="container-page grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="section-eyebrow">Biz haqimizda</p>
              <h2 className="mt-3 max-w-lg text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
                Yoshlar fikri — jiddiy tadqiqot darajasida.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-500">
                UYRN maktab va universitet o‘quvchilariga tadqiqot yuritish, ma’lumot yig‘ish va
                natijalarni nashr etish ko‘nikmalarini beradi. Biz iste’dodni izlamaymiz — uni
                birgalikda shakllantiramiz.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <div className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-sm font-medium text-navy-700 shadow-sm">
                  <Users className="h-4 w-4 text-gold-500" />
                  Guruhda ishlash
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-sm font-medium text-navy-700 shadow-sm">
                  <BookOpen className="h-4 w-4 text-gold-500" />
                  Nashrga tayyorlash
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-sm font-medium text-navy-700 shadow-sm">
                  <GraduationCap className="h-4 w-4 text-gold-500" />
                  Mentor qo‘llab-quvvatlashi
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-navy-400">
                Dastur qanday tuzilgan
              </p>
              <ul className="mt-5 space-y-4">
                {MISSION_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-approved-bg text-approved-fg">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <span className="text-[15px] font-medium text-navy-700">{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex items-center justify-between gap-4 rounded-2xl bg-navy-50 p-4">
                <div>
                  <p className="text-sm font-bold text-navy-900">Keyingi to‘plam: 2026-yil bahor</p>
                  <p className="mt-0.5 text-xs text-navy-400">Arizalar 15-yanvargacha qabul qilinadi.</p>
                </div>
                <Button asChild size="sm" variant="accent">
                  <Link to="/apply">Ariza</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* YO'NALISHLAR */}
        <section id="yonalishlar" className="scroll-mt-24 bg-white py-20 sm:py-24">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="section-eyebrow">Uch yo‘nalish</p>
                <h2 className="mt-3 max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
                  Qaysi soha sizni qiziqtiradi?
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-navy-500">
                Har bir yo‘nalishda mentorlar bilan ishlaysiz, haqiqiy muammoni tanlab, unga
                asoslangan yechim taklif qilasiz.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {DIRECTION_OPTIONS.map((direction, index) => {
                const Icon = DIRECTION_ICONS[direction.icon as keyof typeof DIRECTION_ICONS]
                return (
                  <article
                    key={direction.id}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-cream/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:bg-white hover:shadow-lift"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold-400 transition-transform group-hover:scale-105">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="text-sm font-bold text-navy-200">0{index + 1}</span>
                    </div>
                    <h3 className="mt-6 text-xl font-bold tracking-tight text-navy-900">
                      {direction.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">
                      {direction.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {direction.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-line bg-white px-2.5 py-1 text-xs font-medium text-navy-600"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/apply"
                      className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors hover:text-gold-600"
                    >
                      Shu yo‘nalishga ariza
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* QANDAY ISHLAYDI */}
        <section className="py-20 sm:py-24">
          <div className="container-page">
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-eyebrow">Qanday ishlaydi</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
                Ariyadan nashrgacha — to‘rt qadam
              </h2>
            </div>

            <ol className="relative mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              <div className="absolute left-0 right-0 top-7 hidden h-px bg-line lg:block" />
              {VOLUNTEER_STEPS.map((step, index) => (
                <li key={step.title} className="relative">
                  <div className="flex items-center gap-4 lg:block">
                    <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line bg-white text-lg font-extrabold text-navy-900 shadow-card">
                      {index + 1}
                    </span>
                    <h3 className="text-base font-bold text-navy-900 lg:mt-5">{step.title}</h3>
                  </div>
                  <p className="mt-2 pl-[72px] text-sm leading-relaxed text-navy-500 lg:pl-0">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* NASHRLA */}
        <section id="nashrlar" className="scroll-mt-24 bg-white py-20 sm:py-24">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="section-eyebrow">Nashrlar</p>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
                  Ishtirokchilar yozgan tadqiqotlar
                </h2>
              </div>
              <Button asChild variant="outline">
                <Link to="/login">
                  Nashr arxivi
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {PUBLICATIONS.slice(0, 3).map((publication) => (
                <article
                  key={publication.id}
                  className="flex flex-col rounded-2xl border border-line bg-cream/60 p-6 transition-all hover:border-navy-200 hover:bg-white hover:shadow-card"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant={publication.status === 'published' ? 'approved' : 'pending'}>
                      {publication.status === 'published' ? 'Nashr etilgan' : 'Ko‘rib chiqilmoqda'}
                    </Badge>
                    <span className="text-xs text-navy-400">{formatDate(publication.publishedAt)}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-navy-900">
                    {publication.title}
                  </h3>
                  <div className="mt-auto pt-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gold-600">
                      {publication.journal}
                    </p>
                    <p className="mt-2 text-sm text-navy-500">
                      {publication.coAuthors.join(' · ')}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* JAMOA */}
        <section id="jamoa" className="scroll-mt-24 py-20 sm:py-24">
          <div className="container-page">
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-eyebrow">Jamoa</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
                Mentorlar — tajribali tadqiqotchilar
              </h2>
              <p className="mt-4 text-base text-navy-500">
                Har bir guruhga o‘z sohasida ilmiy ish olib borayotgan mentor biriktiriladi.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {MENTORS_TEAM.map((mentor) => (
                <div
                  key={mentor.name}
                  className="rounded-2xl border border-line bg-white p-6 text-center shadow-card"
                >
                  <Avatar
                    initials={mentor.initials}
                    tone="navy"
                    className="mx-auto h-16 w-16 text-lg"
                  />
                  <h3 className="mt-4 text-base font-bold text-navy-900">{mentor.name}</h3>
                  <p className="mt-1 text-sm font-medium text-gold-600">{mentor.role}</p>
                  <p className="mt-1 text-xs text-navy-400">{mentor.org}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-20 sm:pb-24">
          <div className="container-page">
            <div className="relative overflow-hidden rounded-3xl bg-navy-800 px-6 py-14 text-center text-white sm:px-12 sm:py-16">
              <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-60" />
              <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-gold-400/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />
              <div className="relative mx-auto max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                  Keyingi qadam
                </p>
                <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  G‘oyangiz bormi? Keling, uni tadqiqotga aylantiramiz.
                </h2>
                <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-navy-200 sm:text-base">
                  Ariza to‘ldirish 5 daqiqadan vaqt oladi. Tanlangan ishtirokchilar 5 ish kuni
                  ichida javob oladi.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button asChild variant="accent" size="lg">
                    <Link to="/apply">
                      Qo‘shilish
                      <ArrowRight />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-white/20 bg-transparent text-white hover:border-white/40 hover:bg-white/10"
                  >
                    <Link to="/login">Kirish</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
