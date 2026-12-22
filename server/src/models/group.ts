import mongoose, { Schema, type HydratedDocument, type Model, type Types } from 'mongoose'
import { defineSchema } from './shared'

export interface GroupAttrs {
  name: string
  direction: string
  region: string | null
  mentorId: Types.ObjectId | null
  createdAt: Date
  updatedAt: Date
}

const groupSchema = defineSchema({
  name: { type: String, required: true, trim: true },
  direction: { type: String, required: true, trim: true },
  region: { type: String, default: null },
  mentorId: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
})

groupSchema.virtual('mentor', { ref: 'User', localField: 'mentorId', foreignField: '_id', justOne: true })
groupSchema.virtual('members', { ref: 'GroupMember', localField: '_id', foreignField: 'groupId' })
groupSchema.virtual('submissions', { ref: 'Submission', localField: '_id', foreignField: 'groupId' })
groupSchema.virtual('meetings', { ref: 'Meeting', localField: '_id', foreignField: 'groupId' })

export type GroupDocument = HydratedDocument<GroupAttrs>
export const Group: Model<GroupAttrs> = mongoose.model<GroupAttrs>('Group', groupSchema)
