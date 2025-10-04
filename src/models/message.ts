import { ITrack } from './submission'
import { ITrackRequest } from './trackRequest'
import { IUser } from './user'

export interface IMessage {
	_id: string
	trackRequests: ITrackRequest[]
	sender: IUser
	receiver: IUser
	text?: string
	isRead: boolean
	createdAt: Date
	singleTrack?: ITrack
}
