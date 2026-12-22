import mongoose, { type HydratedDocument, type Model } from 'mongoose'
import { ROLES, defineSchema, type Role } from './shared'

export interface UserAttrs {
  email: string
  passwordHash: string
  fullName: string
  role: Role
  phone: string | null
  region: string | null
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const userSchema = defineSchema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  // select: false — parol hash javoblarda hech qachon ko‘rinmaydi.
  passwordHash: { type: String, required: true, select: false },
  fullName: { type: String, required: true, trim: true },
  role: { type: String, enum: [...ROLES], default: 'MEMBER', index: true },
  phone: { type: String, default: null },
  region: { type: String, default: null },
  isActive: { type: Boolean, default: true },
})

export type UserDocument = HydratedDocument<UserAttrs>
export const User: Model<UserAttrs> = mongoose.model<UserAttrs>('User', userSchema)
