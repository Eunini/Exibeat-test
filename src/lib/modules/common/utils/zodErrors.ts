import { ZodError } from 'zod'

export const formatZodError = (error: ZodError): string =>
	error.issues
		.map(({ path, message }) => `${path.join('.')} ${message.toLowerCase()}`)
		.join(', ')