import 'server-only'
import { z } from 'zod'

export const СreateTrackRequestsDTO = z.object({
  submissionId: z.string(),
  tracksIds: z.array(z.string()),
  message: z.string().optional(),
})

export type СreateTrackRequestsDTO = z.infer<typeof СreateTrackRequestsDTO>
