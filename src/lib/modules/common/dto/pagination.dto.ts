import { z } from 'zod'

export const PaginateDTO = z.object({
	page: z
		.preprocess(
			a => Number(a),
			z
				.number({ invalid_type_error: 'Page must be a number' })
				.positive({ message: 'Page must be a positive number' })
		)
		.optional(),
	limit: z.preprocess(
		a => Number(a),
		z
			.number({ invalid_type_error: 'Limit must be a number' })
			.positive({ message: 'Limit must be a positive number' })
	),
})

export type PaginateDTO = z.infer<typeof PaginateDTO>
