import { NextMiddlewareResult } from 'next/dist/server/web/types'
import type { NextFetchEvent, NextRequest, NextResponse } from 'next/server'

export type Middleware = (
  request: NextRequest,
  event: NextFetchEvent,
  response: NextResponse
) => NextMiddlewareResult | Promise<NextMiddlewareResult>

type MiddlewareFactory = (middleware: Middleware) => Middleware

export function chain(functions: MiddlewareFactory[], index = 0): Middleware {
  const current = functions[index]

  if (current) {
    const next = chain(functions, index + 1)
    return current(next)
  }

  return (request: NextRequest, event: NextFetchEvent, response: NextResponse) => {
    return response
  }
}
