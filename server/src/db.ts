import mongoose from 'mongoose'
import { env } from './env'

/** MongoDB'ga ulanadi. Ulanmasa, jarayon ishga tushmaydi. */
export async function connectDatabase(): Promise<void> {
  mongoose.set('strictQuery', true)

  await mongoose.connect(env.DATABASE_URL, {
    serverSelectionTimeoutMS: 10_000,
  })

  console.log(`MongoDB connected: ${mongoose.connection.name}`)
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect()
}
