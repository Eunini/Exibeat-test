import 'server-only'
import { z } from 'zod'

export const CheckDuplicatesDTO = z.object({
 hash: z.string(),
 duration: z.number().optional(),
})

export type CheckDuplicatesDTO = z.infer<typeof CheckDuplicatesDTO>
