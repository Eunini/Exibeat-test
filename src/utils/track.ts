import { ITrack } from '@/models/submission'
import { ITrackRequest, SubmissionStatus } from '@/models/trackRequest'

export const retrieveTrack = (
	item: ITrack | ITrackRequest
): { image?: string; title: string; status?: SubmissionStatus } => {
	const track = 'track' in item ? item.track : item

	return {
		image: track.trackPhotoUrl,
		status: 'track' in item ? item.status : undefined,
		title: track.title,
	}
}
