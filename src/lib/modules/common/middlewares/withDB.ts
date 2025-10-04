import dbConnect from '@/lib/db/mongoose'
import { NextRequest } from 'next/server'

export function withDB(handler: (req: NextRequest) => Promise<Response>) {
  return async (req: NextRequest) => {
    await dbConnect()
    return handler(req)
  }
}
