import 'server-only'
import { z } from 'zod'

export const AddWishlistTrackDTO = z.object({
	trackId: z.string(),
})

export type AddWishlistTrackDTO = z.infer<typeof AddWishlistTrackDTO>
