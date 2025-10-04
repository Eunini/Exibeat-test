import mongoose, { Schema, model } from 'mongoose'

export interface IGenreGroup {
	key: string
	label: string
}

export interface IGenre extends Document {
	key: string
	label: string
	group?: IGenreGroup
	synonyms?: string[]
	active: boolean
	createdAt: Date
	updatedAt: Date
}

const snakeCase = /^[a-z0-9]+(?:_[a-z0-9]+)*$/

const GenreSchema = new Schema<IGenre>(
	{
		key: {
			type: String,
			required: true,
			unique: true,
			trim: true,
			validate: {
				validator: (v: string) => snakeCase.test(v),
				message: 'key must be snake_case (lowercase, digits, underscores).',
			},
		},
		label: { type: String, required: true, trim: true },

		group: {
			key: { type: String, trim: true, match: snakeCase, index: true },
			label: { type: String, trim: true },
			order: { type: Number },
		},
		synonyms: { type: [String], default: [] },
		active: { type: Boolean, default: true, index: true },
	},
	{ timestamps: true }
)

GenreSchema.index({ 'group.key': 1, label: 1 })
GenreSchema.index({ key: 1 }, { unique: true })
GenreSchema.index({ active: 1, 'group.key': 1 })

GenreSchema.pre('save', function (next) {
	if (this.isModified('synonyms') && Array.isArray(this.synonyms)) {
		this.synonyms = Array.from(new Set(this.synonyms.map(s => s.trim()).filter(Boolean)))
	}
	next()
})

export default mongoose.models.Genre || model<IGenre>('Genre', GenreSchema)
