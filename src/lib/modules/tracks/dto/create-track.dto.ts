import { EPrivacySetting } from '@/lib/db/models/Submission'
import 'server-only'
import { z } from 'zod'

export const СreateTrackDTO = z.object({
	title: z.string(),
	genres: z.array(z.string()),
	bpm: z.union([z.number(), z.array(z.number())]),
	moods: z.array(z.string()),
	musicKey: z
		.string()
		.optional()
		.transform(val => (val === '' ? undefined : val)),
	submissionId: z.string().optional(),
	privacy: z.enum([EPrivacySetting.PRIVATE, EPrivacySetting.PUBLIC]),
	extension: z.string().optional(),
	duration: z.number().optional(),
	type: z.string().optional(),
	hash: z.string().optional(),
	link: z.string(),
	fingerprintMatch: z.string().optional(),
	status: z.string().optional(),
	trackPhotoUrl: z.string().optional(),
})

export type СreateTrackDTO = z.infer<typeof СreateTrackDTO>
