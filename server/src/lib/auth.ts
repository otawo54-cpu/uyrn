import bcrypt from 'bcrypt'
import type { CookieOptions } from 'express'
import jwt, { type SignOptions } from 'jsonwebtoken'
import { env, isProduction } from '../env'
import type { Role } from '../models/shared'

const SALT_ROUNDS = 12
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000

export type AuthUser = {
  id: string
  email: string
  fullName: string
  role: Role
  phone: string | null
  region: string | null
}

export type TokenPayload = {
  sub: string
  email: string
  role: Role
}

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS)
}

export function verifyPassword(password: string, passwordHash: string): Promise<boolean> {
  return bcrypt.compare(password, passwordHash)
}

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
    issuer: 'uyrn-api',
    audience: 'uyrn-web',
  })
}

export function verifyToken(token: string): TokenPayload {
  const decoded = jwt.verify(token, env.JWT_SECRET, {
    issuer: 'uyrn-api',
    audience: 'uyrn-web',
  })

  if (typeof decoded === 'string' || !decoded.sub) {
    throw new Error('Token payload is not valid')
  }

  return {
    sub: String(decoded.sub),
    email: String((decoded as jwt.JwtPayload).email ?? ''),
    role: (decoded as jwt.JwtPayload).role as Role,
  }
}

/** HttpOnly cookie with the session token. */
export const authCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: 'lax',
  path: '/',
  maxAge: SEVEN_DAYS_MS,
}

export const clearCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: 'lax',
  path: '/',
}

/** Fields that are safe to return to the client (MongoDB select string). */
export const publicUserFields = 'email fullName role phone region createdAt'
