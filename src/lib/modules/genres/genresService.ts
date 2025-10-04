
import Genre, { IGenre } from '@/lib/db/models/Genre'
import { AbstractModelService } from '../abstractions/entity-level.abstration'

class GenresService extends AbstractModelService<IGenre> {
	constructor() {
		super(Genre)
	}
}

export const genresService = new GenresService()
