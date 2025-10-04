
import { IMessage } from './message'
import { ISubmission, ITrack } from './submission'
import { IUser } from './user'

export enum SubmissionStatus {
	PENDING = 'pending',
	REJECTED = 'rejected',
	PLAYED = 'played',
	DOWNLOADED = 'downloaded',
	PURCHASED = 'purchased',
	DUPlICATE = 'duplicate',
}

export interface ITrackRequest {
	_id: string
	submission: ISubmission
	user: IUser
	track: ITrack
	status: SubmissionStatus
	message?: IMessage
	createdAt: Date
	isDeclined?: boolean
}
