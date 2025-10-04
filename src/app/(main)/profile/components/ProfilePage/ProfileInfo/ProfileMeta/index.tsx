'use client'

import { IUser, UserRole, IRoleSpecificProfile } from '@/models/user'
import LocationIcon from '@/sources/images/icons/LocationIcon'
import { ArrowRightLeft } from 'lucide-react'
import { useEffect } from 'react'
import { useProfileView } from '@/contexts/ProfileViewContext'
import { formatGenres } from '@/utils/format'

export default function ProfileMeta({
	user,
	isOwnProfile,
}: {
	user: IUser & {
		email: string
		missingBio: boolean
		missingLoves: boolean
		missingLinks: boolean
		hasMissingFields: boolean
		lovedItems: string[]
		locationText: string | null
	}
	isOwnProfile: boolean
}) {
	const { viewingRole, setViewingRole, setViewingRoleForUser, getStoredViewingRole, setIsViewingOtherUser } = useProfileView()

	const { locationText, lovedItems, genres, bio, roles, role, activeRole, djProfile, producerProfile } = user
	const userRoles = roles && roles.length > 0 ? roles : (role ? [role] : [])
	const hasMultipleRoles = userRoles.length > 1

	useEffect(() => {
		if (!isOwnProfile) {
			setIsViewingOtherUser(true)
			if (!viewingRole && user._id) {
				const storedRole = getStoredViewingRole(user._id)

				if (storedRole && userRoles.includes(storedRole)) {
					setViewingRole(storedRole)
				} else {
					const initialRole = activeRole || userRoles[0]
					setViewingRole(initialRole)
				}
			}
		} else {
			setIsViewingOtherUser(false)
			setViewingRole(null) // Own profile doesn't use viewing role
		}
	}, [isOwnProfile, activeRole, userRoles, viewingRole, setViewingRole, setIsViewingOtherUser, getStoredViewingRole, user._id])

	const currentDisplayRole = isOwnProfile
		? (activeRole || userRoles[0])
		: (viewingRole || activeRole || userRoles[0])

	const getRoleSpecificData = (roleType: UserRole): IRoleSpecificProfile => {
		const baseProfile = {
			name: user.name,
			profilePicture: user.profilePicture,
			bio,
			genres,
			lovedArtists: lovedItems,
			lovedLabels: user.lovedLabels || [],
			instagramLink: user.instagramLink || '',
			soundcloudLink: user.soundcloudLink || '',
			bandCampLink: user.bandCampLink || ''
		}

		// Merge role-specific data but don't override with null/undefined values
		if (roleType === UserRole.Dj && djProfile) {
			const filteredDjProfile = Object.fromEntries(
				//eslint-disable-next-line
				Object.entries(djProfile).filter(([_, value]) => value != null && value !== '')
			)
			return { ...baseProfile, ...filteredDjProfile }
		} else if (roleType === UserRole.Producer && producerProfile) {
			const filteredProducerProfile = Object.fromEntries(
				//eslint-disable-next-line
				Object.entries(producerProfile).filter(([_, value]) => value != null && value !== '')
			)
			return { ...baseProfile, ...filteredProducerProfile }
		}

		return baseProfile
	}

	const currentRoleData = getRoleSpecificData(currentDisplayRole)

	const handleRoleClick = (roleToSwitch: UserRole) => {
		if (!isOwnProfile && hasMultipleRoles && user._id) {
			setViewingRoleForUser(roleToSwitch, user._id)
		}
	}

	const roleString1 = currentDisplayRole === UserRole.Dj ? 'DJ' : 'Producer'
	const roleString2 = hasMultipleRoles
		? (currentDisplayRole === UserRole.Dj ? 'Producer' : 'DJ')
		: null

	return (
		<div className="flex flex-col ml-6 md:ml-0 space-y-2 md:space-y-4 w-full">
			<div className="flex flex-col md:flex-row items-center md:items-baseline gap-2 md:gap-4">
				<h1 className="uppercase text-white text-[20px] md:text-[24px] font-semibold">
					{currentRoleData.name || user.email || `User ${user._id.slice(-6)}`}
				</h1>
				{isOwnProfile ? (
					<div className="flex text-[12px] font-bold items-center my-auto">
						<span className="font-weight-700 mr-1 px-2" style={{ fontSize: '12px', backgroundColor: 'white', borderRadius: '4px', color: 'black' }}>{roleString1}</span>
					</div>
				) : (
					<div className="flex text-[12px] font-bold items-center justify-center my-auto">
						<span
							className={`font-weight-700 px-2`}
							style={{
								fontSize: '12px',
								backgroundColor: 'white',
								borderRadius: '4px',
								color: 'black'
							}}
							onClick={() => handleRoleClick(currentDisplayRole)}
						>
							{roleString1}
						</span>
						{roleString2 && hasMultipleRoles && (
							<>
								<ArrowRightLeft className="fill-white stroke-white ml-1 mr-0" style={{ width: '12px', height: '12px' }} />
								<span
									className="font-weight-700 ml-1 cursor-pointer hover:underline"
									style={{
										fontSize: '12px',
										color: 'white',
									}}
									onClick={() => handleRoleClick(currentDisplayRole === UserRole.Dj ? UserRole.Producer : UserRole.Dj)}
								>
									{roleString2}
								</span>
							</>
						)}
					</div>
				)}

				{locationText && (
					<div className="flex items-center md:text-[14px] font-bold my-auto" style={{ fontSize: '12px' }}>
						<LocationIcon className="mr-1" />
						{locationText}

					</div>
				)}
			</div>
			<div>
				{currentRoleData.bio ? (
					<p className="text-[12px] md:text-[14px] font-normal line-clamp-3 whitespace-pre-line max-w-[60vw]">
						{currentRoleData.bio}
					</p>
				) : isOwnProfile && hasMultipleRoles ? (
					<p className="text-[12px] text-gray-200 md:text-[14px] italic">
						Complete your bio description for {roleString1}
					</p>
				) : isOwnProfile ? (
					<p className="text-[12px] text-gray-200 md:text-[14px] italic">
						Complete your bio description
					</p>
				) : null}
			</div>
			<div className="space-y-1">
				{currentRoleData.genres && currentRoleData.genres.length > 0 && (
					<p className="text-[12px] md:text-[14px]">
						<b>Genre</b>: {formatGenres(currentRoleData.genres, false)}
					</p>
				)}
				{currentRoleData.lovedArtists && currentRoleData.lovedArtists.length > 0 ? (
					<p className="text-[12px] md:text-[14px]">
						<b>Loves</b>: {currentRoleData.lovedArtists.join(', ')}
					</p>
				) : isOwnProfile && hasMultipleRoles ? (
					<p className="text-[12px] text-gray-200 md:text-[14px] italic">Complete your music taste for {roleString1}</p>
				) : isOwnProfile ? (
					<p className="text-[12px] text-gray-200 md:text-[14px] italic">Complete your music taste</p>
				) : null}
			</div>
		</div>
	)
}
