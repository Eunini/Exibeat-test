import 'server-only'
import { z } from 'zod'

export const GenerateGetPresignedUrlDTO = z.object({
 anonymous: z.boolean().optional(),
})

export type GenerateGetPresignedUrlDTO = z.infer<typeof GenerateGetPresignedUrlDTO>
