import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { User } from '@/types'
import { apiRequest } from './api'

export type ApiRole = 'MEMBER' | 'MENTOR' | 'ADMIN'

export interface AuthUser {
  id: string
  email: string
  fullName: string
  role: ApiRole
  phone: string | null
  region: string | null
}

/** Rol uchun bosh sahifa. */
export const roleHome: Record<ApiRole, string> = {
  MEMBER: '/member',
  MENTOR: '/mentor',
  ADMIN: '/admin',
}

const roleLabels: Record<ApiRole, string> = {
  MEMBER: 'A’zo',
  MENTOR: 'Mentor',
  ADMIN: 'Administrator',
}

export function roleLabel(role: ApiRole): string {
  return roleLabels[role]
}

/** Ism-familiyadan bosh harflar: "Dilnoza Karimova" -> "DK". */
export function initialsOf(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'U'
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

/** Header’dagi ko‘rinish uchun namunaviy foydalanuvchini haqiqiy hisob bilan almashtiradi. */
export function toHeaderUser(base: User, authUser: AuthUser | null): User {
  if (!authUser) return base
  return {
    ...base,
    id: authUser.id,
    fullName: authUser.fullName,
    email: authUser.email,
    initials: initialsOf(authUser.fullName),
  }
}

interface AuthState {
  user: AuthUser | null
  status: 'loading' | 'ready'
  login: (email: string, password: string) => Promise<AuthUser>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready'>('loading')

  // Sahifa ochilganda cookie hali yaroqli bo‘lsa, hisobni tiklaydi.
  useEffect(() => {
    let active = true

    apiRequest<{ user: AuthUser }>('/auth/me')
      .then((data) => {
        if (active) setUser(data.user)
      })
      .catch(() => {
        if (active) setUser(null)
      })
      .finally(() => {
        if (active) setStatus('ready')
      })

    return () => {
      active = false
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const data = await apiRequest<{ user: AuthUser }>('/auth/login', {
      method: 'POST',
      body: { email, password },
    })
    setUser(data.user)
    setStatus('ready')
    return data.user
  }, [])

  const logout = useCallback(async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' })
    } catch {
      // Cookie baribir o‘chiriladi; xato foydalanuvchini ushlab turmasin.
    }
    setUser(null)
  }, [])

  const value = useMemo<AuthState>(() => ({ user, status, login, logout }), [user, status, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthState {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth faqat AuthProvider ichida ishlaydi')
  return context
}
