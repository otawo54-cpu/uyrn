/** Backend manzili. Standart: bir domendagi `/api`. */
const baseUrl = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/+$/, '')

export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  body?: unknown
}

/**
 * API so‘rovi. Cookie (`uyrn_token`) yuboriladi va qabul qilinadi.
 * Xato javoblari `ApiError` bo‘lib chiqadi.
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  let response: Response

  try {
    response = await fetch(`${baseUrl}${path}`, {
      method: options.method ?? 'GET',
      credentials: 'include',
      headers: options.body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    })
  } catch {
    throw new ApiError(0, 'Serverga ulanib bo‘lmadi. API ishlayotganini tekshiring.')
  }

  const text = await response.text()
  let data: unknown = null
  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = null
  }

  if (!response.ok) {
    const message = (data as { error?: { message?: string } } | null)?.error?.message
    throw new ApiError(response.status, message ?? `So‘rov xatosi (${response.status})`)
  }

  // JSON o‘rniga HTML kelsa, `/api` proksisi ishlamayapti.
  if (data === null) {
    throw new ApiError(
      response.status,
      'API topilmadi. Server HTML qaytardi. Hosting’da API_URL o‘rnatilganini va qayta deploy qilinganini tekshiring.',
    )
  }

  return data as T
}
