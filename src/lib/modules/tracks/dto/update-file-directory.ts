import 'server-only'
import { z } from 'zod'

export const UpdateFileDirectoryDTO = z.object({
	oldKey: z.string().describe('The old key of the file in the storage'),
})

export type UpdateFileDirectoryDTO = z.infer<typeof UpdateFileDirectoryDTO>
