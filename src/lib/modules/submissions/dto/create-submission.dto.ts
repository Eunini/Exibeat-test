import { EPrivacySetting } from '@/lib/db/models/Submission'
import 'server-only'
import { z } from 'zod'

export const СreateSubmissionDTO = z.object({
	title: z.string(),
	genres: z.array(z.string()),
	bpm: z.union([z.number(), z.array(z.number())]),
	moods: z.array(z.string()),
	privacy: z.enum([EPrivacySetting.PRIVATE, EPrivacySetting.PUBLIC]),
	referenceLink: z.string().optional(),
	endDate: z.string(),
	message: z.string().optional(),
	place: z.string().optional(),
	submissionPhotoUrl: z.string().optional(),
	trackLimit: z.number().nullable().optional(),
	skipConfirmation: z.boolean().optional(),
})

export type СreateSubmissionDTO = z.infer<typeof СreateSubmissionDTO>
