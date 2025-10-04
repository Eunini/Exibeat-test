import { Role } from '@/lib/db/models/User'
import 'server-only'
import { z } from 'zod'

// Role-specific profile schema
const RoleSpecificProfileSchema = z
	.object({
		name: z.string().nullable().optional(),
		profilePicture: z.string().nullable().optional(),
		bio: z.string().nullable().optional(),
		genres: z.array(z.string()).nullable().optional(),
		lovedArtists: z.array(z.string()).nullable().optional(),
		lovedLabels: z.array(z.string()).nullable().optional(),
		instagramLink: z.string().url('Invalid link').nullable().optional(),
		soundcloudLink: z.string().url('Invalid link').nullable().optional(),
		bandCampLink: z.string().url('Invalid link').nullable().optional(),
	})
	.optional()

const passwordRule =
	'Password must contain at least 8 characters, including a number, a lowercase letter, and an uppercase letter'

export const СreateUserDTO = z.object({
	profilePicture: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
	role: z.enum([Role.Producer, Role.DJ]).optional(), // Keep for backward compatibility
	roles: z.array(z.enum([Role.Producer, Role.DJ])).optional(), // New field for multiple roles
	activeRole: z.enum([Role.Producer, Role.DJ]).optional(), // Active role for multi-role users
	country: z.string().nullable().optional(),
	city: z.string().nullable().optional(),
	genres: z.array(z.string()).nullable().optional(),
	gender: z.string().nullable().optional(),
	lovedArtists: z.array(z.string()).nullable().optional(),
	lovedLabels: z.array(z.string()).nullable().optional(),
	bio: z.string().nullable().optional(),
	soundcloudLink: z.string().url('Invalid link').nullable().optional(),
	bandCampLink: z.string().url('Invalid link').nullable().optional(),
	instagramLink: z.string().url('Invalid link').nullable().optional(),
	email: z.string().toLowerCase().email('Invalid email address'),
	password: z
		.string()
		.refine(val => val.length > 7 && /[a-z]/.test(val) && /[A-Z]/.test(val) && /[0-9]/.test(val), {
			message: passwordRule,
		}),
	provider: z.enum(['local', 'google']).optional(),
	googleId: z.string().optional(),
	callbackUrl: z.string().optional(),
	onboarding: z.boolean().optional(),
	// Role-specific profiles
	djProfile: RoleSpecificProfileSchema.nullable().optional(),
	producerProfile: RoleSpecificProfileSchema.nullable().optional(),
})

export type CreateUserDTO = z.infer<typeof СreateUserDTO>
