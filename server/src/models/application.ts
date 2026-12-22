import mongoose, { Schema, type HydratedDocument, type Model, type Types } from 'mongoose'
import { APPLICATION_STATUSES, defineSchema, type ApplicationStatus } from './shared'

export interface ApplicationAttrs {
  fullName: string
  email: string
  phone: string
  age: number
  region: string
  direction: string
  motivation: string
  parentalConsent: boolean
  parentalName: string | null
  parentalPhone: string | null
  status: ApplicationStatus
  reviewNote: string | null
  reviewedAt: Date | null
  reviewedById: Types.ObjectId | null
  userId: Types.ObjectId | null
  groupId: Types.ObjectId | null
  createdAt: Date
  updatedAt: Date
}

const applicationSchema = defineSchema({
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true, index: true },
  phone: { type: String, required: true, trim: true },
  age: { type: Number, required: true },
  region: { type: String, required: true, trim: true },
  direction: { type: String, required: true, trim: true },
  motivation: { type: String, required: true, trim: true },
  parentalConsent: { type: Boolean, default: false },
  parentalName: { type: String, default: null },
  parentalPhone: { type: String, default: null },
  status: { type: String, enum: [...APPLICATION_STATUSES], default: 'PENDING', index: true },
  reviewNote: { type: String, default: null },
  reviewedAt: { type: Date, default: null },
  reviewedById: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  groupId: { type: Schema.Types.ObjectId, ref: 'Group', default: null },
})

// Bir hisobga bitta ariza bog‘lanadi. Bog‘lanmagan (null) arizalar indeksga kirmaydi.
applicationSchema.index(
  { userId: 1 },
  { unique: true, partialFilterExpression: { userId: { $type: 'objectId' } } },
)

// Populate qilingan obyektlar javobda `user` va `group` nomi bilan chiqadi.
applicationSchema.virtual('user', { ref: 'User', localField: 'userId', foreignField: '_id', justOne: true })
applicationSchema.virtual('group', { ref: 'Group', localField: 'groupId', foreignField: '_id', justOne: true })

export type ApplicationDocument = HydratedDocument<ApplicationAttrs>
export const Application: Model<ApplicationAttrs> = mongoose.model<ApplicationAttrs>('Application', applicationSchema)
