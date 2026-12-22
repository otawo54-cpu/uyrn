import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bell, LogOut, Menu, X } from 'lucide-react'
import type { User } from '@/types'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const PUBLIC_NAV = [
  { label: 'Haqida', to: '/#haqida' },
  { label: 'Yo‘nalishlar', to: '/#yonalishlar' },
  { label: 'Nashrlar', to: '/#nashrlar' },
  { label: 'Jamoa', to: '/#jamoa' },
]

interface HeaderProps {
  user?: User
  appNav?: { label: string; to: string }[]
  onLogout?: () => void
}

export function Header({ user, appNav, onLogout }: HeaderProps) {
  const [language, setLanguage] = useState<'UZ' | 'EN'>('UZ')
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const isApp = Boolean(user && appNav)

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-800 text-white">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <div className="flex items-center gap-8">
          <Link to="/" className="group flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-400 text-base font-extrabold tracking-tight text-navy-900">
              U
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-lg font-extrabold tracking-tight text-gold-400">UYRN</span>
              <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.14em] text-navy-200 sm:block">
                Yoshlar tadqiqot tarmog‘i
              </span>
            </span>
          </Link>

          {!isApp && (
            <nav className="hidden items-center gap-6 lg:flex" aria-label="Asosiy navigatsiya">
              {PUBLIC_NAV.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-sm font-medium text-navy-100 transition-colors hover:text-gold-300"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}

          {isApp && (
            <nav className="hidden items-center gap-1 md:flex" aria-label="Kabinet navigatsiyasi">
              {appNav?.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-navy-100 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="flex items-center rounded-lg border border-white/15 p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label="Til tanlash"
          >
            {(['UZ', 'EN'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                aria-pressed={language === lang}
                onClick={() => setLanguage(lang)}
                className={cn(
                  'rounded-md px-2 py-1 transition-colors',
                  language === lang
                    ? 'bg-white/15 text-white'
                    : 'text-navy-200 hover:text-white',
                )}
              >
                {lang}
              </button>
            ))}
          </div>

          {isApp && user ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                className="relative hidden rounded-lg p-2 text-navy-100 transition-colors hover:bg-white/10 hover:text-white sm:block"
                aria-label="Bildirishnomalar"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-gold-400" />
              </button>
              <div className="hidden items-center gap-2.5 border-l border-white/15 pl-3 sm:flex">
                <Avatar initials={user.initials} tone="gold" className="h-9 w-9" />
                <div className="hidden leading-tight lg:block">
                  <p className="text-sm font-semibold text-white">{user.fullName}</p>
                  <p className="text-xs text-navy-200">{user.direction}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onLogout?.()
                  navigate('/')
                }}
                className="rounded-lg p-2 text-navy-100 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Chiqish"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 lg:flex">
              <Button
                asChild
                variant="ghost"
                className="text-navy-100 hover:bg-white/10 hover:text-white"
              >
                <Link to="/login">Kirish</Link>
              </Button>
              <Button asChild variant="accent">
                <Link to="/apply">Qo‘shilish</Link>
              </Button>
            </div>
          )}

          <button
            type="button"
            className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-navy-800 lg:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {(isApp && appNav ? appNav : PUBLIC_NAV).map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-navy-100 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            {!isApp && (
              <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
                <Button asChild variant="outline" className="flex-1 border-white/20 bg-transparent text-white hover:bg-white/10">
                  <Link to="/login" onClick={() => setMenuOpen(false)}>
                    Kirish
                  </Link>
                </Button>
                <Button asChild variant="accent" className="flex-1">
                  <Link to="/apply" onClick={() => setMenuOpen(false)}>
                    Qo‘shilish
                  </Link>
                </Button>
              </div>
            )}
            {isApp && (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onLogout?.()
                  navigate('/')
                }}
                className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-navy-100 hover:bg-white/10 hover:text-white"
              >
                <LogOut className="h-4 w-4" />
                Chiqish
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
