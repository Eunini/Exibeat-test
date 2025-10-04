import React from 'react'

import { cn } from '@/lib/utils'
import { ISubmission, PrivacySetting } from '@/models/submission'
import { formatBPM, formatGenres, formatMoods } from '@/utils/format'

import { Badge } from '../ui/badge'

interface Props extends Pick<ISubmission, 'moods' | 'genres' | 'bpm'> {
	className?: string
	inbox?: boolean
	privacy?: PrivacySetting
}

const Meta = ({
	moods,
	genres,
	bpm,
	className,
	inbox = false,
	privacy = PrivacySetting.PUBLIC,
}: Props) => {
	const formatedBPM = formatBPM(bpm, inbox)
	const baseBadges = [
		formatGenres(genres, inbox),
		`${formatedBPM} ${formatedBPM.includes('bpm') ? '' : 'bpm'}`,
		formatMoods(moods, inbox),
	]

	return (
		<div className={cn('flex flex-wrap gap-1 [&>span]:bg-grey-lighter [&>span]:border-grey [&>span]:rounded-[3px] [&>span]:leading-[14px]', className)}>
			{privacy === PrivacySetting.PRIVATE && (
				<Badge
					variant="outline"
					className={cn(
						'px-2 py-0 text-xs bg-[#F3F3F3] border-[#F3F3F3] text-blue-600 rounded-xs font-light'
					)}
				>
					Private
				</Badge>
			)}
			{baseBadges.map((badge, index) => (
				<Badge
					key={index}
					variant="outline"
					className="py-0 px-2 h-auto text-xs bg-[#F3F3F3] border-[#F3F3F3] text-black font-normal rounded-xs"
				>
					{badge}
				</Badge>
			))}
		</div>
	)
}

export default Meta