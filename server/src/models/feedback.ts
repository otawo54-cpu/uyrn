import mongoose, { Schema, type HydratedDocument, type Model, type Types } from 'mongoose'
import { defineSchema } from './shared'

export interface FeedbackAttrs {
  submissionId: Types.ObjectId
  authorId: Types.ObjectId
  comment: string
  createdAt: Date
}

const feedbackSchema = defineSchema(
  {
    submissionId: { type: Schema.Types.ObjectId, ref: 'Submission', required: true, index: true },
    authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    comment: { type: String, required: true, trim: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)

feedbackSchema.virtual('author', { ref: 'User', localField: 'authorId', foreignField: '_id', justOne: true })

export type FeedbackDocument = HydratedDocument<FeedbackAttrs>
export const Feedback: Model<FeedbackAttrs> = mongoose.model<FeedbackAttrs>('Feedback', feedbackSchema)
