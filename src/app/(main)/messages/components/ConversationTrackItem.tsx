'use client'

import CustomLoader from '@/components/CustomLoader'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { SubmissionStatus } from '@/models/trackRequest'
import defaultTrackRequest from '@/sources/images/defaultTrackRequest.jpg'
import { Pause, Play } from 'lucide-react'
import useUserStore from '@/store/user'

interface ConversationTrackItemProps {
	track: any
	submissionId?: string
	className?: string
	allConversationTracks?: any[]
	trackRequestId?: string
	status?: SubmissionStatus
	submission?: any
}

export default function ConversationTrackItem({
	track,
	className,
	submission,
}: ConversationTrackItemProps) {
	const user = useUserStore(state => state.user)

	if (!track) {
		return null
	}

	const DISABLED_OPACITY = 0.28
	const DISABLED_GRAYSCALE = 0.4
	const DISABLED_TRANSITION = 'opacity 160ms ease, filter 160ms ease'

	const extractId = (item: any) => {
		if (item === null || item === undefined) return null
		if (typeof item === 'string' || typeof item === 'number') return String(item)
		if (typeof item === 'object') {
			const id = item._id ?? item.id ?? item?.user?._id ?? item?.user?.id
			return id ? String(id) : null
		}
		return null
	}

	const userId = user?._id

	// Simplified for candidate test - removed download/purchase tracking
	const isTrackOwner = !!(userId && String(extractId(track?.user)) === String(userId))
	const isTrackDisabled = false // Simplified - tracks are never disabled in test

	const isSubmissionOwner = !!(
		user?._id &&
		(String(user._id) === String(extractId(submission?.createdBy)) ||
			String(user._id) === String(extractId(submission)))
	)

	const handlePlayTrack = async () => {
		// Simplified for candidate test - audio player removed
		console.log('Track play functionality - to be implemented by candidate')
	}

	// Simplified - no audio player in test
	const isCurrentTrack = false
	const isPlaying = false
	const isTrackLoading = false

	const trackImageUrl = track.trackPhotoUrl || track.user?.profilePicture
	const hasImage = !!trackImageUrl

	const disabledStyle: React.CSSProperties | undefined = isTrackDisabled
		? {
			opacity: DISABLED_OPACITY,
			filter: `grayscale(${DISABLED_GRAYSCALE})`,
			transition: DISABLED_TRANSITION,
		}
		: { transition: DISABLED_TRANSITION }

	return (
		<div
			className={cn(
				'relative flex items-center gap-0 border-dashed first:border-t-1 border-b-1 border-[#6C6C89] py-1',
				className
			)}
		>
			<div className={cn('flex items-center gap-0 w-full')} style={disabledStyle}>
				{/* Play Button */}
				<Button
					size="sm"
					variant="ghost"
					onClick={handlePlayTrack}
					disabled={isTrackLoading || isTrackDisabled}
					aria-label={isTrackDisabled ? 'Track removed' : isPlaying ? 'Pause' : 'Play'}
					className={cn(
						'w-8 h-8 p-0 flex-shrink-0 transition-all duration-200 border-none',
						(isTrackLoading || isTrackDisabled) && 'cursor-wait'
					)}
				>
					{isTrackLoading ? (
						<CustomLoader width={24} height={24} />
					) : isPlaying ? (
						<Pause className="w-3 h-3 text-black fill-black" />
					) : (
						<Play className="w-3 h-3 text-black fill-black" />
					)}
				</Button>

				<div
					className={cn('w-8 h-8 flex-shrink-0 relative bg-cover bg-center')}
					style={
						hasImage
							? {
								backgroundImage: `url(${trackImageUrl})`,
							}
							: {
								backgroundImage: `url(${defaultTrackRequest.src || defaultTrackRequest})`,
							}
					}
				></div>

				{/* Track Title and Artist */}
				<div className="flex-1 min-w-0 ml-2">
					<p
						className={cn(
							'font-medium text-sm truncate transition-colors',
							isCurrentTrack ? 'text-blue-600' : 'text-gray-900',
							isTrackDisabled && 'max-w-[70%]'
						)}
					>
						{(isTrackDisabled && track.title.length > 28) ? track.title.slice(0, 28) + '...'
							: track.title || 'Untitled Track'}
					</p>
					{track.user?.name && <p className="text-xs text-gray-500 truncate">by {track.user.name}</p>}
				</div>
			</div>

			{isTrackDisabled && (
				<span className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 text-xs text-black text-12px font-normal">
					{isSubmissionOwner ? 'Removed by producer' : 'Removed'}
				</span>
			)}
		</div>
	)
}
