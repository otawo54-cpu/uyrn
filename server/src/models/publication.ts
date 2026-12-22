import mongoose, { Schema, type HydratedDocument, type Model, type Types } from 'mongoose'
import { defineSchema } from './shared'

export interface PublicationAttrs {
  title: string
  authors: string | null
  abstract: string
  url: string | null
  publishedAt: Date | null
  authorId: Types.ObjectId
  createdAt: Date
}

const publicationSchema = defineSchema(
  {
    title: { type: String, required: true, trim: true },
    authors: { type: String, default: null },
    abstract: { type: String, required: true, trim: true },
    url: { type: String, default: null },
    publishedAt: { type: Date, default: null },
    authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)

publicationSchema.virtual('author', { ref: 'User', localField: 'authorId', foreignField: '_id', justOne: true })

export type PublicationDocument = HydratedDocument<PublicationAttrs>
export const Publication: Model<PublicationAttrs> = mongoose.model<PublicationAttrs>('Publication', publicationSchema)
