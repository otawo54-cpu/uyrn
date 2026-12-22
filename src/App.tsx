import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ProtectedRoute } from '@/components/RouteGuard'
import { AuthProvider } from '@/lib/auth'
import Landing from '@/pages/Landing'
import Apply from '@/pages/Apply'
import Login from '@/pages/Login'
import Member from '@/pages/Member'
import Mentor from '@/pages/Mentor'
import Admin from '@/pages/Admin'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }, 60)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    return undefined
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute role="MEMBER" />}>
            <Route path="/member" element={<Member />} />
          </Route>
          <Route element={<ProtectedRoute role="MENTOR" />}>
            <Route path="/mentor" element={<Mentor />} />
          </Route>
          <Route element={<ProtectedRoute role="ADMIN" />}>
            <Route path="/admin" element={<Admin />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
