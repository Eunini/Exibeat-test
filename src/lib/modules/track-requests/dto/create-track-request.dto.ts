import 'server-only'
import { z } from 'zod'

export const СreateTrackRequestDTO = z.object({
  submissionId: z.string(),
  trackId: z.string(),
  message: z.string().optional(),
})

export type СreateTrackRequestDTO = z.infer<typeof СreateTrackRequestDTO>
