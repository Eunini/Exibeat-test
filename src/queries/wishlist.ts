import { ITrack } from '@/models/submission'
import { API } from '@/utils/api'

const endpoint = 'wishlist'

export interface IWishlistResponse {
	user: string
	tracks: ITrack[]
}

class WishlistService {
	getWishlist() {
		return API.get<IWishlistResponse>(endpoint)
	}
	addTrack(trackId: string) {
		return API.post<IWishlistResponse>(endpoint, { trackId })
	}
	removeTrack(trackId: string) {
		return API.delete<IWishlistResponse>(`${endpoint}?trackId=${trackId}`)
	}
}

export const wishlistService = new WishlistService()
