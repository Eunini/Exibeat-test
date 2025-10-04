'use client'

import React from 'react'

import SendMessageModal from '@/components/SendMessageModal'
import { Button } from '@/components/ui/button'
import { useProfileView } from '@/contexts/ProfileViewContext'
import { cn } from '@/lib/utils'
import { IUser } from '@/models/user'
// import { userService } from '@/queries/user'
import useAppDialogsStore from '@/store/app-dialogs'
import { toast } from 'sonner'

import FollowingDialog from './FollowingDialog'
import ProfileDialog from './ProfileDialog'

import SocialMedia from '../SocialMedia'

export default function ProfileStats({
	user,
	isCurrentUserProfile,
	isFollowing,
	followQuota,
	slug,
	currentUserId,
	isLoading,
	onFollowChange,
}: {
	user: IUser & {
		missingBio: boolean
		missingLoves: boolean
		missingLinks: boolean
		hasMissingFields: boolean
		lovedItems: string[]
		locationText: string | null
	}
	isCurrentUserProfile: boolean
	isFollowing: boolean
	slug: string
	isLoading: boolean
	onFollowChange: () => void
	currentUserId?: string
	followQuota?: { following: number; followers: number }
}) {
	const {
		bandCampLink,
		soundcloudLink,
		instagramLink,
		hasMissingFields,
		name,
		profilePicture,
		_id,
		djProfile,
		producerProfile,
		roles,
		role,
		activeRole,
	} = user
	const [openFollowingDialog, setOpenFollowingDialog] = React.useState<
		'followers' | 'following' | undefined
	>()
	const [isMessageModalOpen, setIsMessageModalOpen] = React.useState(false)

	const openAuthDialog = useAppDialogsStore(state => state.setAuthDialog)
	const openConfirmDialog = useAppDialogsStore(state => state.setConfirmDialog)
	const { viewingRole, isViewingOtherUser } = useProfileView()

	const getRoleSpecificRecipient = () => {
		const userRoles = roles?.length ? roles : role ? [role] : []
		const currentRole = isViewingOtherUser && viewingRole ? viewingRole : activeRole || userRoles[0]

		let roleSpecificName = name
		let roleSpecificPicture = profilePicture

		if (currentRole === 'dj' && djProfile) {
			roleSpecificName = djProfile.name || name
			roleSpecificPicture = djProfile.profilePicture || profilePicture
		} else if (currentRole === 'producer' && producerProfile) {
			roleSpecificName = producerProfile.name || name
			roleSpecificPicture = producerProfile.profilePicture || profilePicture
		}

		return {
			_id: _id || slug,
			name: roleSpecificName || 'Unknown User',
			profilePicture: roleSpecificPicture,
			roles,
			role,
			activeRole,
			djProfile,
			producerProfile,
		}
	}

	const handleFollow = async (id: string, follow: boolean) => {
		if (!currentUserId) {
			openAuthDialog({
				title: 'JOIN TO CONNECT WITH DJs',
				description: 'log in or sign up for free to start connecting with DJs.',
			})
			return
		}

		try {
			// TODO: Candidate will implement follow/unfollow via API
			onFollowChange()
		} catch (e) {
			console.error('Follow error:', e)
			toast.error(e.message || 'Failed to follow user')
		}
	}

	const handleOpenFollowDialog = async (activeTab: 'followers' | 'following') => {
		setOpenFollowingDialog(activeTab)
	}

	const handleMessage = () => {
		if (!currentUserId) {
			openAuthDialog({
				title: 'LOGIN TO SEND MESSAGE',
				description: 'Log in or sign up for free to start messaging with other users.',
			})
			return
		}
		setIsMessageModalOpen(true)
	}

	return (
		<div className="flex flex-col md:items-baseline">
			{isCurrentUserProfile && (
				<ProfileDialog
					edit={!hasMissingFields}
					triggerText={hasMissingFields ? 'Complete profile' : 'Edit profile'}
					modalTitle={hasMissingFields ? 'COMPLETE PROFILE' : 'EDIT PROFILE'}
					className="ml-auto text-xs"
				/>
			)}
			{currentUserId && !isCurrentUserProfile && followQuota && (
				<div className="flex gap-2 ml-auto">
					<Button
						variant="accent"
						size="sm"
						aria-checked={isFollowing}
						className={cn('w-[96px] h-[24px] justify-center', {
							'!bg-white text-blue border border-blue': isFollowing,
						})}
						onClick={() => handleFollow(slug, !!isFollowing)}
						disabled={isLoading}
					>
						{isFollowing ? 'Following' : 'Follow'}
					</Button>
					<Button
						variant="accent"
						size="sm"
						className="w-[96px] h-[24px] bottom-4 md:bottom-auto border border-blue text-white hover:bg-white hover:text-gray-900 transition-colors duration-300 justify-center"
						onClick={handleMessage}
						disabled={isLoading}
					>
						Message
					</Button>
				</div>
			)}
			{followQuota && (
				<div className="flex [&>button]:text-white gap-6 ml-auto mt-[61px] mb-[32px]">
					{(['followers', 'following'] as const).map(type => (
						<button
							key={type}
							onClick={() => handleOpenFollowDialog(type)}
							className="font-normal flex flex-col items-end cursor-pointer"
						>
							<span className="text-[20px]">{followQuota[type] || 0}</span>
							<span className="text-xs">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
						</button>
					))}
				</div>
			)}
			<SocialMedia
				bandCampLink={bandCampLink}
				soundcloudLink={soundcloudLink}
				instagramLink={instagramLink}
			/>
			<FollowingDialog
				open={!!openFollowingDialog}
				onOpenChange={() => setOpenFollowingDialog(undefined)}
				isCurrentUser={isCurrentUserProfile}
				followersCount={followQuota?.followers}
				followingCount={followQuota?.following}
				userId={slug}
				onFollowChange={onFollowChange}
				defaultActiveTab={openFollowingDialog || 'followers'}
			/>

			{/* Send Message Modal */}
			<SendMessageModal
				isOpen={isMessageModalOpen}
				onClose={() => setIsMessageModalOpen(false)}
				recipient={getRoleSpecificRecipient()}
				receiverRole={isViewingOtherUser && viewingRole ? viewingRole : undefined}
				onMessageSent={() => {
					// Could redirect to messages page or show success notification
				}}
			/>
		</div>
	)
}
