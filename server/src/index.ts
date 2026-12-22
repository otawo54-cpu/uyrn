import { createApp } from './app'
import { connectDatabase, disconnectDatabase } from './db'
import { env } from './env'

async function main() {
  await connectDatabase()

  const app = createApp()

  const server = app.listen(env.PORT, () => {
    console.log(`UYRN API is running on port ${env.PORT} (${env.NODE_ENV})`)
  })

  async function shutdown(signal: string) {
    console.log(`${signal} received, shutting down...`)
    server.close(() => {
      void disconnectDatabase().finally(() => process.exit(0))
    })
    // Do not hang forever if a connection stays open.
    setTimeout(() => process.exit(1), 10_000).unref()
  }

  process.on('SIGTERM', () => void shutdown('SIGTERM'))
  process.on('SIGINT', () => void shutdown('SIGINT'))
}

process.on('unhandledRejection', (reason) => {
  console.error('[api] unhandled rejection:', reason)
})

main().catch((error) => {
  console.error('[api] startup failed:', error)
  process.exit(1)
})
