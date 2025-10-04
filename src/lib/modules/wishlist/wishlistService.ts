import Track from '@/lib/db/models/Track'
import Wishlist, { IWishlist } from '@/lib/db/models/Wishlist'
import { Types } from 'mongoose'

import { AbstractModelService } from '../abstractions/entity-level.abstration'
import { NotFoundException } from '../common/exeptions'

class WishlistService extends AbstractModelService<IWishlist> {
	constructor() {
		super(Wishlist)
	}

	private async populateWishlist(wishlist: IWishlist, currentUserId?: string) {
		// Include deleted tracks for the wishlist owner, but exclude them for others
		const matchCriteria =
			currentUserId && wishlist.user.toString() === currentUserId
				? {} // Include all tracks (including deleted) for the owner
				: { isDeleted: { $ne: true } } // Exclude deleted tracks for others

		return wishlist.populate({
			path: 'tracks',
			match: matchCriteria,
			populate: {
				path: 'user',
				select: '_id name profilePicture djProfile producerProfile roles role activeRole',
			},
		})
	}

	async getWishlist(userId: string, currentUserId?: string) {
		let wishlist = await Wishlist.findOne({ user: userId })

		if (!wishlist) {
			wishlist = new Wishlist({ user: userId, tracks: [] })
			await wishlist.save()
		}

		return this.populateWishlist(wishlist, currentUserId)
	}

	async addTrack(userId: string, trackId: string) {
		const track = await Track.findById(trackId)
		if (!track) {
			throw new NotFoundException('Track not found or has been deleted')
		}

		const trackObjectId = new Types.ObjectId(trackId)

		let wishlist = await Wishlist.findOne({ user: userId })

		if (!wishlist) {
			wishlist = new Wishlist({ user: userId, tracks: [] })
		}

		const alreadyAdded = wishlist.tracks.some(
			(id: { toString: () => string }) => id.toString() === trackObjectId.toString()
		)

		if (!alreadyAdded) {
			wishlist.tracks.push(trackObjectId)
			await wishlist.save()
		}

		return this.populateWishlist(wishlist, userId)
	}

	async removeTrack(userId: string, trackId: string) {
		const trackObjectId = new Types.ObjectId(trackId)

		const wishlist = await Wishlist.findOne({ user: userId })

		if (!wishlist) {
			throw new NotFoundException('Wishlist not found')
		}

		wishlist.tracks = wishlist.tracks.filter(
			(id: { toString: () => string }) => id.toString() !== trackObjectId.toString()
		)

		await wishlist.save()

		return this.populateWishlist(wishlist, userId)
	}
}

export const wishlistService = new WishlistService()
