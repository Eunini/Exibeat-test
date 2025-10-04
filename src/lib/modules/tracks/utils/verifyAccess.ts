import { ITrack, PrivacySetting } from '@/lib/db/models/Track'

import { ForbiddenException } from '../../common/exeptions'
import { ITokenPayload } from '../../common/interfaces'

export function verifyUserAccessToTrack(track: ITrack, user: ITokenPayload) {
	const isPrivate = track.privacy === PrivacySetting.PRIVATE

	const isTrackOwner = track.user?._id === user.sub

	if (isPrivate && !isTrackOwner) throw new ForbiddenException()
}
