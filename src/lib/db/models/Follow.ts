import mongoose, { Document, Schema } from 'mongoose'

import { IUser } from './User'

export interface IFollow extends Document {
	following: IUser | string
	follower: IUser | string
}

const FollowSchema: Schema<IFollow> = new Schema(
	{
		following: { type: Schema.Types.ObjectId, ref: 'User', required: true },
		follower: {
			type: Schema.Types.ObjectId,
			ref: 'User',
			required: true,
		},
	},
	{
		timestamps: true,
	}
)

FollowSchema.index({ follower: 1, following: 1 }, { unique: true })

export default mongoose.models.Follow || mongoose.model<IFollow>('Follow', FollowSchema)
