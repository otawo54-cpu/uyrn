/** Error that the HTTP layer turns into a JSON response. */
export class HttpError extends Error {
  readonly status: number
  readonly details?: unknown

  constructor(status: number, message: string, details?: unknown) {
    super(message)
    this.name = 'HttpError'
    this.status = status
    this.details = details
  }
}

export const badRequest = (message: string, details?: unknown) => new HttpError(400, message, details)
export const unauthorized = (message = 'Avtorizatsiya talab qilinadi') => new HttpError(401, message)
export const forbidden = (message = 'Bu amal uchun ruxsat yo‘q') => new HttpError(403, message)
export const notFound = (message = 'Ma’lumot topilmadi') => new HttpError(404, message)
export const conflict = (message: string) => new HttpError(409, message)
