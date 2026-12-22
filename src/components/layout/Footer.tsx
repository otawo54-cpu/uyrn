import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, Send } from 'lucide-react'

const FOOTER_LINKS = [
  {
    title: 'Tarmoq',
    links: [
      { label: 'Haqida', to: '/#haqida' },
      { label: 'Yo‘nalishlar', to: '/#yonalishlar' },
      { label: 'Nashrlar', to: '/#nashrlar' },
      { label: 'Jamoa', to: '/#jamoa' },
    ],
  },
  {
    title: 'Ishtirokchilar uchun',
    links: [
      { label: 'Ariza topshirish', to: '/apply' },
      { label: 'Kirish', to: '/login' },
      { label: 'Mentorlik', to: '/apply' },
      { label: 'FAQ', to: '/#haqida' },
    ],
  },
  {
    title: 'Resurslar',
    links: [
      { label: 'Tadqiqot qo‘llanmasi', to: '/#nashrlar' },
      { label: 'Nashr arxivi', to: '/#nashrlar' },
      { label: 'Maxfiylik siyosati', to: '/#haqida' },
      { label: 'Aloqa', to: '/#jamoa' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-200">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-400 text-base font-extrabold text-navy-900">
                U
              </span>
              <span className="text-lg font-extrabold tracking-tight text-gold-400">UYRN</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-300">
              O‘zbekiston yoshlari tadqiqot tarmog‘i. Talabalar va maktab o‘quvchilarini ilmiy
              tadqiqotga jalb qilamiz.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href="https://t.me/uyrn"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="rounded-lg border border-white/10 p-2 text-navy-200 transition-colors hover:border-gold-400/50 hover:text-gold-300"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href="mailto:info@uyrn.uz"
                aria-label="Email"
                className="rounded-lg border border-white/10 p-2 text-navy-200 transition-colors hover:border-gold-400/50 hover:text-gold-300"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
                {group.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-navy-300 transition-colors hover:text-gold-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-navy-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 UYRN. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center gap-5">
            <a href="#haqida" className="transition-colors hover:text-navy-200">
              Maxfiylik siyosati
            </a>
            <a href="#haqida" className="transition-colors hover:text-navy-200">
              Foydalanish shartlari
            </a>
            <a
              href="mailto:info@uyrn.uz"
              className="inline-flex items-center gap-1 transition-colors hover:text-navy-200"
            >
              info@uyrn.uz
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
