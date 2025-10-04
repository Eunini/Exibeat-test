import { Role } from '@/lib/db/models/User'
import 'server-only'
import { z } from 'zod'

export const СreateMessageDTO = z.object({
	trackRequests: z.array(z.record(z.string(), z.string())).optional(),
	sender: z.string(),
	receiver: z.string(),
	senderRole: z.nativeEnum(Role).optional(),
	receiverRole: z.nativeEnum(Role).optional(),
	text: z.string().optional(),
	singleTrack: z.string().optional(),
})

export type СreateMessageDTO = z.infer<typeof СreateMessageDTO>
