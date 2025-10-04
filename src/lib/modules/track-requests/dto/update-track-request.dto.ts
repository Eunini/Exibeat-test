import 'server-only'
import { z } from 'zod'

export const UpdateTrackRequestsDTO = z.object({
  status: z.string(),
})

export type UpdateTrackRequestsDTO = z.infer<typeof UpdateTrackRequestsDTO>
