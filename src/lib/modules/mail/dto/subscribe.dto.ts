import 'server-only'
import { z } from 'zod'

export const SubscribeDTO = z.object({
	email: z.string().toLowerCase().trim().email('Invalid email address').min(1, 'Email is required'),
	roles: z.array(z.string().trim().min(1, 'Role is required')).min(1, 'Role is required'),
})

export type SubscribeDTO = z.infer<typeof SubscribeDTO>
