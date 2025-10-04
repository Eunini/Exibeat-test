import { IFollow } from '@/lib/db/models/Follow'
import Follow from '@/lib/db/models/Follow'

import { AbstractModelService } from '../abstractions/entity-level.abstration'

class FollowService extends AbstractModelService<IFollow> {
	constructor() {
		super(Follow)
	}

	async create(userId: string, following: string) {
		try {
			const result = await Follow.updateOne(
				{ follower: userId, following },
				{ follower: userId, following },
				{ upsert: true, setDefaultsOnInsert: true }
			)
			return result
		} catch (error) {
			if (error.code === 11000) {
				throw new Error('You are already following this user')
			}
			throw error
		}
	}
}

export const followService = new FollowService()
