'use client'

import { useMemo } from 'react'
import React from 'react'

import Avatar from '@/components/Avatar'
import { IUser } from '@/models/user'
import useUserStore from '@/store/user'

import ProfileMeta from './ProfileMeta'
import ProfileStats from './ProfileStats'

interface ProfileInfoProps {
	user: IUser
	slug: string
}

const ProfileInfo = ({ user: serverUser, slug }: ProfileInfoProps) => {
	const currentUser = useUserStore(state => state.user)
	const currentUserId = currentUser?._id
	const isCurrentUserProfile = currentUserId === slug || !slug

	// Use mock follow data - no API calls
	const followQuota = {
		followers: (serverUser as any)?.followersCount || 0,
		following: (serverUser as any)?.followingCount || 0,
	}

	const isFollowing = false // Mock data

	const handleFollowChange = () => {
		// TODO: Candidate will implement this with API call
		console.log('Follow/Unfollow action - to be implemented by candidate')
	}

	const profileImageUrl = serverUser?.profilePicture

	const profileData = useMemo(() => {
		if (!serverUser) return null
		return {
			...serverUser,
			locationText: null,
			missingBio: false,
			missingLoves: false,
			missingLinks: false,
			hasMissingFields: false,
			lovedItems: [],
		}
	}, [serverUser])

	if (!profileData) {
		return null
	}

	return (
		<div className="w-full p-4 md:p-6 text-white relative flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 min-h-[225px]">
			<Avatar
				src={profileImageUrl || undefined}
				entityId={serverUser?._id}
				width={170}
				height={170}
				className="w-[120px] h-[120px] md:w-[170px] md:h-[170px] mr-5"
			/>
			<ProfileMeta user={profileData} isOwnProfile={isCurrentUserProfile} />
			<ProfileStats
				followQuota={followQuota}
				user={profileData}
				slug={serverUser?._id}
				onFollowChange={handleFollowChange}
				isCurrentUserProfile={isCurrentUserProfile}
				isFollowing={isFollowing}
				currentUserId={currentUserId}
				isLoading={false}
			/>
		</div>
	)
}

export default ProfileInfo
