import { pick } from 'es-toolkit/compat'
import 'server-only'
import { z } from 'zod'

import { СreateUserDTO } from './create-user.dto'

export const UpdateUserDTO = z.object({
	...pick(СreateUserDTO.shape, [
		'profilePicture',
		'name',
		'country',
		'role',
		'roles',
		'activeRole',
		'city',
		'genres',
		'gender',
		'lovedArtists',
		'lovedLabels',
		'bio',
		'soundcloudLink',
		'bandCampLink',
		'instagramLink',
		'djProfile',
		'producerProfile',
	]),
})

export type UpdateUserDTO = z.infer<typeof UpdateUserDTO>
