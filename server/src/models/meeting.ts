import mongoose, { Schema, type HydratedDocument, type Model, type Types } from 'mongoose'
import { MEETING_STATUSES, defineSchema, type MeetingStatus } from './shared'

export interface MeetingAttrs {
  title: string
  scheduledAt: Date
  location: string | null
  notes: string | null
  status: MeetingStatus
  groupId: Types.ObjectId
  organizerId: Types.ObjectId
  createdAt: Date
}

const meetingSchema = defineSchema(
  {
    title: { type: String, required: true, trim: true },
    scheduledAt: { type: Date, required: true },
    location: { type: String, default: null },
    notes: { type: String, default: null },
    status: { type: String, enum: [...MEETING_STATUSES], default: 'SCHEDULED' },
    groupId: { type: Schema.Types.ObjectId, ref: 'Group', required: true },
    organizerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)

meetingSchema.index({ groupId: 1, scheduledAt: 1 })

meetingSchema.virtual('group', { ref: 'Group', localField: 'groupId', foreignField: '_id', justOne: true })
meetingSchema.virtual('organizer', { ref: 'User', localField: 'organizerId', foreignField: '_id', justOne: true })

export type MeetingDocument = HydratedDocument<MeetingAttrs>
export const Meeting: Model<MeetingAttrs> = mongoose.model<MeetingAttrs>('Meeting', meetingSchema)
