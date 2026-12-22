import type { Request } from 'express'
import type { output, ZodType } from 'zod'

/** Parse request input with a Zod schema. Bad input throws a ZodError (mapped to 400). */
export function parseBody<S extends ZodType>(schema: S, req: Request): output<S> {
  return schema.parse(req.body ?? {})
}

export function parseQuery<S extends ZodType>(schema: S, req: Request): output<S> {
  return schema.parse(req.query ?? {})
}

export function parseParams<S extends ZodType>(schema: S, req: Request): output<S> {
  return schema.parse(req.params ?? {})
}
