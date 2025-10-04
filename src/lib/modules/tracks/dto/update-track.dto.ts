import { PrivacySetting } from '@/models/submission'
import { z } from 'zod'

export const UpdateTrackDTO = z.object({
	title: z.string().optional(),
	genres: z.array(z.string()).optional(),
	bpm: z.union([z.number(), z.array(z.number())]).optional(),
	moods: z.array(z.string()).optional(),
	musicKey: z.string().optional(),
	type: z.string().optional(),
	extension: z.string().optional(),
	submissionId: z.string().optional(),
	link: z.string().optional(),
	privacy: z.enum([PrivacySetting.PRIVATE, PrivacySetting.PUBLIC]).optional(),
	duration: z.number().optional(),
	hash: z.string().optional(),
	trackPhotoUrl: z.string().optional(),
	fingerprintMatch: z.string().optional(),
	status: z.string().optional(),
})

export type UpdateTrackDTO = z.infer<typeof UpdateTrackDTO>
