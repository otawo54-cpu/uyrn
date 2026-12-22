import mongoose, { Schema, type HydratedDocument, type Model, type Types } from 'mongoose'
import { SUBMISSION_STATUSES, defineSchema, type SubmissionStatus } from './shared'

export interface SubmissionAttrs {
  title: string
  summary: string
  fileUrl: string | null
  status: SubmissionStatus
  authorId: Types.ObjectId
  groupId: Types.ObjectId | null
  createdAt: Date
  updatedAt: Date
}

const submissionSchema = defineSchema({
  title: { type: String, required: true, trim: true },
  summary: { type: String, required: true, trim: true },
  fileUrl: { type: String, default: null },
  status: { type: String, enum: [...SUBMISSION_STATUSES], default: 'DRAFT' },
  authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  groupId: { type: Schema.Types.ObjectId, ref: 'Group', default: null, index: true },
})

submissionSchema.index({ groupId: 1, status: 1 })

submissionSchema.virtual('author', { ref: 'User', localField: 'authorId', foreignField: '_id', justOne: true })
submissionSchema.virtual('group', { ref: 'Group', localField: 'groupId', foreignField: '_id', justOne: true })
submissionSchema.virtual('feedbacks', { ref: 'Feedback', localField: '_id', foreignField: 'submissionId' })

export type SubmissionDocument = HydratedDocument<SubmissionAttrs>
export const Submission: Model<SubmissionAttrs> = mongoose.model<SubmissionAttrs>('Submission', submissionSchema)
