import { CryptoUtil } from '@/utils/crypto'
import mongoose, { Schema } from 'mongoose'

import { ISubmission } from './Submission'

export enum Role {
	Producer = 'producer',
	DJ = 'dj',
}

export enum Genders {
	Male = 'male',
	Female = 'Female',
	Other = 'other',
}

export interface IRoleSpecificProfile {
	name?: string
	profilePicture?: string
	bio?: string
	genres?: string[]
	lovedArtists?: string[]
	lovedLabels?: string[]
	instagramLink?: string
	soundcloudLink?: string
	bandCampLink?: string
}

export enum Status {
	Blocked = 'blocked',
	Invited = 'invited',
	TokenExpired = 'token_expired',
	Active = 'active',
	Inactive = 'inactive',
}

export interface IUser extends mongoose.Document<string> {
	profilePicture?: string
	name?: string
	email: string
	bio?: string
	country?: string
	city?: string
	password?: string
	role?: Role
	roles?: Role[]
	activeRole?: Role
	genres?: string[]
	gender?: string
	lovedArtists?: string[]
	lovedLabels?: string[]
	instagramLink?: string
	soundcloudLink?: string
	bandCampLink?: string
	// Role-specific profile data
	djProfile?: IRoleSpecificProfile
	producerProfile?: IRoleSpecificProfile
	googleId?: string
	provider: 'local' | 'google'
	refreshToken?: string
	profileCompleted: boolean
	emailVerified?: Date
	resetPasswordToken?: string
	resetPasswordExpires?: number
	accessToken?: string
	accessTokenExpires?: number
	status: Status
	producerDJSelectionList: boolean
	inbox?: mongoose.Types.ObjectId | ISubmission
	primaryGroupKey?: string
	haveToShowOnboardingCompleteDialog?: boolean
	hasSeenOnboardingCompleteDialog?: boolean
	hasRole(role: Role): boolean
	addRole(role: Role): void
	removeRole(role: Role): void
	getUserRoles(): Role[]
	checkPassword(password: string): Promise<boolean>
	getRoleSpecificProfile(role: Role): IRoleSpecificProfile
	getDefaultDisplayProfile(): IRoleSpecificProfile & { displayRole: Role | null }
}

const UsersSchema = new mongoose.Schema<IUser>(
	{
		name: {
			type: String,
			maxlength: 400,
			trim: true,
			default: null,
		},
		profilePicture: {
			type: String,
			default: null,
		},
		email: {
			type: String,
			required: [true, 'Email is required'],
			unique: true,
			lowercase: true,
			trim: true,
			match: [/\S+@\S+\.\S+/, 'Please use a valid email address'],
		},
		country: {
			type: String,
			default: null,
		},
		city: {
			type: String,
			default: null,
		},
		password: {
			type: String,
			default: null,
			select: false,
		},
		role: {
			type: String,
			enum: Role,
			default: null,
		},
		roles: {
			type: [String],
			enum: Role,
			default: null,
		},
		activeRole: {
			type: String,
			enum: Role,
			default: null,
		},
		genres: { type: [String], default: null },
		gender: {
			type: String,
			default: null,
		},
		bio: {
			type: String,
			default: null,
		},
		lovedArtists: {
			type: [String],
			default: null,
		},
		lovedLabels: {
			type: [String],
			default: null,
		},
		instagramLink: {
			type: String,
			default: null,
		},
		soundcloudLink: {
			type: String,
			default: null,
		},
		bandCampLink: {
			type: String,
			default: null,
		},
		// Role-specific profile data
		djProfile: {
			name: { type: String, default: null },
			profilePicture: { type: String, default: null },
			bio: { type: String, default: null },
			genres: { type: [String], default: null },
			lovedArtists: { type: [String], default: null },
			lovedLabels: { type: [String], default: null },
			instagramLink: { type: String, default: null },
			soundcloudLink: { type: String, default: null },
			bandCampLink: { type: String, default: null },
		},
		producerProfile: {
			name: { type: String, default: null },
			profilePicture: { type: String, default: null },
			bio: { type: String, default: null },
			genres: { type: [String], default: null },
			lovedArtists: { type: [String], default: null },
			lovedLabels: { type: [String], default: null },
			instagramLink: { type: String, default: null },
			soundcloudLink: { type: String, default: null },
			bandCampLink: { type: String, default: null },
		},
		provider: {
			type: String,
			enum: ['local', 'google'],
			default: 'local',
		},
		status: {
			type: String,
			enum: Status,
			default: Status.Inactive,
			required: true,
		},
		producerDJSelectionList: {
			type: Boolean,
			default: false,
			required: true,
		},
		googleId: {
			type: String,
			default: null,
			select: false,
		},
		refreshToken: {
			type: String,
			default: null,
			select: false,
		},
		primaryGroupKey: { type: String, default: null },
		haveToShowOnboardingCompleteDialog: { type: Boolean, default: false },
		hasSeenOnboardingCompleteDialog: { type: Boolean, default: false },
		profileCompleted: { type: Boolean, default: false },
		emailVerified: { type: Date, default: null },
		resetPasswordToken: { type: String, default: null, select: false },
		resetPasswordExpires: { type: Number, default: null, select: false },
		accessToken: { type: String, default: null, select: false },
		accessTokenExpires: { type: Number, default: null, select: false },
		inbox: {
			type: Schema.Types.ObjectId,
			ref: 'Submission',
			default: null,
		},
	},
	{
		timestamps: true,
	}
)

// Middleware to ensure roles array is populated and activeRole is set
UsersSchema.pre('save', function () {
	if (this.role && (!this.roles || this.roles.length === 0)) {
		this.roles = [this.role]
	}

	// Set default activeRole to the first available role
	if (!this.activeRole && this.roles && this.roles.length > 0) {
		this.activeRole = this.roles[0]
	} else if (!this.activeRole && this.role) {
		this.activeRole = this.role
	}
})

UsersSchema.methods.hasRole = function (role: Role): boolean {
	return this.roles?.includes(role) || this.role === role
}

UsersSchema.methods.addRole = function (role: Role): void {
	if (!this.roles) {
		this.roles = []
	}
	if (!this.roles.includes(role)) {
		this.roles.push(role)
	}

	if (!this.role) {
		this.role = this.roles[0]
	}
}

UsersSchema.methods.removeRole = function (role: Role): void {
	if (this.roles) {
		this.roles = this.roles.filter((r: Role) => r !== role)
		// Update primary role if removed
		if (this.role === role) {
			this.role = this.roles.length > 0 ? this.roles[0] : null
		}
	}
}

UsersSchema.methods.getUserRoles = function (): Role[] {
	return this.roles || (this.role ? [this.role] : [])
}

UsersSchema.methods.getRoleSpecificProfile = function (role: Role): IRoleSpecificProfile {
	// Helper to convert null to undefined for TypeScript compatibility
	const sanitizeValue = (value: any) => (value === null ? undefined : value)

	const fallbackProfile = {
		name: sanitizeValue(this.name),
		profilePicture: sanitizeValue(this.profilePicture),
		bio: sanitizeValue(this.bio),
		genres: sanitizeValue(this.genres),
		lovedArtists: sanitizeValue(this.lovedArtists),
		lovedLabels: sanitizeValue(this.lovedLabels),
		instagramLink: sanitizeValue(this.instagramLink),
		soundcloudLink: sanitizeValue(this.soundcloudLink),
		bandCampLink: sanitizeValue(this.bandCampLink),
	}

	const sanitizeProfile = (profile: any) => {
		if (!profile) return {}
		const sanitized: any = {}
		for (const [key, value] of Object.entries(profile)) {
			sanitized[key] = sanitizeValue(value)
		}
		return sanitized
	}

	if (role === Role.DJ) {
		return { ...fallbackProfile, ...sanitizeProfile(this.djProfile) }
	} else if (role === Role.Producer) {
		return { ...fallbackProfile, ...sanitizeProfile(this.producerProfile) }
	}

	return fallbackProfile
}

UsersSchema.methods.getDefaultDisplayProfile = function (): IRoleSpecificProfile & {
	displayRole: Role | null
} {
	const primaryRole = this.role

	if (!primaryRole) {
		const sanitizeValue = (value: any) => (value === null ? undefined : value)
		return {
			name: sanitizeValue(this.name),
			profilePicture: sanitizeValue(this.profilePicture),
			bio: sanitizeValue(this.bio),
			genres: sanitizeValue(this.genres),
			lovedArtists: sanitizeValue(this.lovedArtists),
			lovedLabels: sanitizeValue(this.lovedLabels),
			instagramLink: sanitizeValue(this.instagramLink),
			soundcloudLink: sanitizeValue(this.soundcloudLink),
			bandCampLink: sanitizeValue(this.bandCampLink),
			displayRole: null,
		}
	}

	return {
		...this.getRoleSpecificProfile(primaryRole),
		displayRole: primaryRole,
	}
}

UsersSchema.methods.checkPassword = async function (password: string) {
	if (!this.password) return false
	return await CryptoUtil.compare(password, this.password)
}

export default mongoose.models?.User || mongoose.model<IUser>('User', UsersSchema)
