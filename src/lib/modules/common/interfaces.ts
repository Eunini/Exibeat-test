import { Role } from '@/lib/db/models/User'

export interface ITokenPayload {
	sub: string
	email: string
	role?: Role
	roles?: Role[]
	activeRole?: Role
}
