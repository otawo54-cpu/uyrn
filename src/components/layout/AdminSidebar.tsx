import { Link, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  CalendarDays,
  FileText,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  UsersRound,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

export type AdminSection =
  | 'arizalar'
  | 'azolar'
  | 'guruhlar'
  | 'mentorlar'
  | 'muddatlar'
  | 'resurslar'
  | 'nashrlar'
  | 'sozlamalar'

const NAV_ITEMS: { id: AdminSection; label: string; icon: LucideIcon }[] = [
  { id: 'arizalar', label: 'Arizalar', icon: FileText },
  { id: 'azolar', label: 'A’zolar', icon: Users },
  { id: 'guruhlar', label: 'Guruhlar', icon: UsersRound },
  { id: 'mentorlar', label: 'Mentorlar', icon: GraduationCap },
  { id: 'muddatlar', label: 'Muddatlar', icon: CalendarDays },
  { id: 'resurslar', label: 'Resurslar', icon: FolderOpen },
  { id: 'nashrlar', label: 'Nashrlar', icon: BookOpen },
  { id: 'sozlamalar', label: 'Sozlamalar', icon: Settings },
]

interface AdminSidebarProps {
  active: AdminSection
  onSelect: (section: AdminSection) => void
  mobileOpen: boolean
  onMobileClose: () => void
  onLogout?: () => void
  admin?: { fullName: string; initials: string; role: string }
}

export function AdminSidebar({
  active,
  onSelect,
  mobileOpen,
  onMobileClose,
  onLogout,
  admin = { fullName: 'Sardor Akramov', initials: 'SA', role: 'Administrator' },
}: AdminSidebarProps) {
  const navigate = useNavigate()

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Menyuni yopish"
          className="fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col bg-navy-900 text-navy-100 transition-transform duration-300 lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-white/10 px-5">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-400 text-base font-extrabold text-navy-900">
              U
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-base font-extrabold tracking-tight text-gold-400">UYRN</span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-navy-300">
                Admin panel
              </span>
            </span>
          </Link>
          <button
            type="button"
            className="rounded-lg p-1.5 text-navy-200 hover:bg-white/10 hover:text-white lg:hidden"
            onClick={onMobileClose}
            aria-label="Yopish"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Admin navigatsiyasi">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-400">
            Boshqaruv
          </p>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(item.id)
                      onMobileClose()
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-navy-200 hover:bg-white/5 hover:text-white',
                    )}
                  >
                    <Icon
                      className={cn(
                        'h-[18px] w-[18px]',
                        isActive ? 'text-gold-400' : 'text-navy-400 group-hover:text-navy-200',
                      )}
                    />
                    {item.label}
                    {item.id === 'arizalar' && (
                      <span className="ml-auto rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-bold text-navy-900">
                        4
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-gold-300">
              <LayoutDashboard className="h-4 w-4" />
              Haftalik hisobot
            </div>
            <p className="mt-2 text-xs leading-relaxed text-navy-300">
              Bu hafta 12 ta yangi ariza keldi. 3 tasi ko‘rib chiqilishi kerak.
            </p>
          </div>
        </nav>

        <div className="border-t border-white/10 p-3">
          <div className="flex items-center gap-2.5 rounded-xl px-2 py-2">
            <Avatar initials={admin.initials} tone="gold" className="h-9 w-9" />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-semibold text-white">{admin.fullName}</p>
              <p className="text-xs text-navy-300">{admin.role}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                onLogout?.()
                navigate('/')
              }}
              className="rounded-lg p-1.5 text-navy-300 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Chiqish"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
