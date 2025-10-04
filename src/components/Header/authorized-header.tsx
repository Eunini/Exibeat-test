'use client'

import React from 'react'

import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Route } from '@/utils/routes'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import Avatar from '../Avatar'
import useMessagesStore from '@/store/messages'
import useUserStore from '@/store/user'
import MessageNotificationOffIcon from '@/sources/images/icons/MessageNotificationOffIcon'
import MessageNotificationOnIcon from '@/sources/images/icons/MessageNotificationOnIcon'

const AuthorizedHeader = () => {
	const user = useUserStore(state => state.user)
	const { unreadCount } = useMessagesStore()
	const pathname = usePathname()
	const isOnboardingRoute = pathname.startsWith('/onboarding')

	return (
		<nav className="flex items-center gap-4">
			{/* Messages Link */}
			{!isOnboardingRoute && (
				<Link href={Route.MESSAGES} className="relative">
					<div className="p-2 rounded-full hover:bg-white/10 transition-colors relative" >
						{unreadCount > 0 ? (
							<MessageNotificationOnIcon />
						) : (
							<MessageNotificationOffIcon />
						)}
					</div>
				</Link>
			)}
			{!isOnboardingRoute && (
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<div className="cursor-pointer">
							<Avatar
								src={user?.profilePicture || ''}
								entityId={user?._id || ''}
								width={40}
								height={40}
								className="w-[40px] h-[40px] rounded-full"
							/>
						</div>
					</DropdownMenuTrigger>

					<DropdownMenuContent
						align="end"
						className="bg-black text-white border-none p-0 rounded-bl-sm !w-[180px] min-w-[180px] max-w-[180px]"
					>
						<DropdownMenuItem
							asChild
							className="p-0 m-0 focus:bg-transparent focus:text-white rounded-none"
						>
							<Link href={Route.PROFILE}>
								<div className="w-full px-4 py-2 text-sm font-normal text-left text-white hover:bg-white/10 cursor-pointer">
									Go to my profile
								</div>
							</Link>
						</DropdownMenuItem>


						<DropdownMenuSeparator className="w-full border-t m-0" style={{ borderColor: '#6C6C89' }} />

					</DropdownMenuContent>
				</DropdownMenu>
			)}
		</nav>
	)
}

export default AuthorizedHeader
