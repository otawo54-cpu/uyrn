import { Schema, Types, type SchemaDefinition, type SchemaOptions } from 'mongoose'

/** Rollar: a'zo, mentor, administrator */
export const ROLES = ['MEMBER', 'MENTOR', 'ADMIN'] as const
export type Role = (typeof ROLES)[number]

export const APPLICATION_STATUSES = ['PENDING', 'APPROVED', 'REJECTED'] as const
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number]

export const SUBMISSION_STATUSES = ['DRAFT', 'SUBMITTED', 'REVIEWED', 'APPROVED'] as const
export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number]

export const MEETING_STATUSES = ['SCHEDULED', 'DONE', 'CANCELED'] as const
export type MeetingStatus = (typeof MEETING_STATUSES)[number]

type Json = Record<string, unknown>

/** API JSON shakli: `_id` o‘rniga `id`, ObjectId qiymatlar matnga aylanadi. */
function toJSON(_doc: unknown, ret: Json) {
  const id = ret._id
  if (id) {
    ret.id = String(id)
    delete ret._id
  }
  delete ret.__v

  for (const key of Object.keys(ret)) {
    const value = ret[key]
    if (value instanceof Types.ObjectId) ret[key] = value.toString()
  }

  return ret
}

export function defineSchema(definition: SchemaDefinition, options: SchemaOptions = {}) {
  return new Schema(definition, {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true, transform: toJSON },
    toObject: { virtuals: true, transform: toJSON },
    ...options,
  })
}
