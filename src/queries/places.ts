import { SelectFiledOption } from '@/components/ui/select'
import { API } from '@/utils/api'
import { buildQuery } from '@/utils/query'

const endpoint = 'places/'

class PlacesService {
	async fetchCities(
		country: string,
		headers?: RequestInit['headers']
	): Promise<SelectFiledOption[]> {
		return API.get<SelectFiledOption[]>(
			`${endpoint}cities${buildQuery({ country })}`,
			headers && { headers }
		)
	}
}

export const placesService = new PlacesService()
