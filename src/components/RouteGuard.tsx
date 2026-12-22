import { Navigate, Outlet } from 'react-router-dom'
import { roleHome, useAuth, type ApiRole } from '@/lib/auth'

interface ProtectedRouteProps {
  role: ApiRole
}

/** Faqat tizimga kirgan va roli mos foydalanuvchini o‘tkazadi. */
export function ProtectedRoute({ role }: ProtectedRouteProps) {
  const { user, status } = useAuth()

  if (status === 'loading') {
    return (
      <div className="grid min-h-screen place-items-center bg-cream text-sm font-medium text-navy-500">
        Yuklanmoqda…
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={roleHome[user.role]} replace />

  return <Outlet />
}
