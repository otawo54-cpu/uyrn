import mongoose, { Schema, type HydratedDocument, type Model, type Types } from 'mongoose'
import { defineSchema } from './shared'

export interface GroupMemberAttrs {
  groupId: Types.ObjectId
  userId: Types.ObjectId
  joinedAt: Date
}

const groupMemberSchema = defineSchema(
  {
    groupId: { type: Schema.Types.ObjectId, ref: 'Group', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    joinedAt: { type: Date, default: () => new Date() },
  },
  { timestamps: { createdAt: false, updatedAt: false } },
)

groupMemberSchema.index({ groupId: 1, userId: 1 }, { unique: true })

groupMemberSchema.virtual('group', { ref: 'Group', localField: 'groupId', foreignField: '_id', justOne: true })
groupMemberSchema.virtual('user', { ref: 'User', localField: 'userId', foreignField: '_id', justOne: true })

export type GroupMemberDocument = HydratedDocument<GroupMemberAttrs>
export const GroupMember: Model<GroupMemberAttrs> = mongoose.model<GroupMemberAttrs>('GroupMember', groupMemberSchema)
