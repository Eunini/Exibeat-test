import { EPrivacySetting } from '@/lib/db/models'
import 'server-only'
import { z } from 'zod'

export const UpdateSubmissionDTO = z.object({
	title: z.string().optional(),
	genres: z.array(z.string()).optional().default([]),
	bpm: z.union([z.number(), z.array(z.number())]).optional(),
	moods: z.array(z.string()).optional().default([]),
	privacy: z.enum([EPrivacySetting.PRIVATE, EPrivacySetting.PUBLIC]).optional(),
	referenceLink: z.string().optional(),
	endDate: z.string().optional(),
	message: z.string().optional(),
	place: z.string().optional(),
	submissionPhotoUrl: z.string().optional(),
	trackLimit: z.number().nullable().optional(),
	skipConfirmation: z.boolean().optional(),
	skipSuccess: z.boolean().optional(),
})

export type UpdateSubmissionDTO = z.infer<typeof UpdateSubmissionDTO>
