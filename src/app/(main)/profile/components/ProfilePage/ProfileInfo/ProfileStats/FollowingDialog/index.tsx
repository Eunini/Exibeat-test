import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import React from 'react'

import Avatar from '@/components/Avatar'
import CustomLoader from '@/components/CustomLoader'
import SearchInput from '@/components/FollowingDialogSearch'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { IUser } from '@/models/user'
// import { userService } from '@/queries/user'
import useAppDialogsStore from '@/store/app-dialogs'
import { Route } from '@/utils/routes'
import Link from 'next/link'
import { toast } from 'sonner'
// import useSWRInfinite from 'swr/infinite'
// import { useSession } from 'next-auth/react'

const PAGE_SIZE = 20

type FollowItemProps = {
	user: IUser & { isFollowing: boolean }
	currentUserId?: string
	onFollow: () => void
	index?: number
}

const FollowItem = React.memo(function FollowItem({
	user,
	currentUserId,
	onFollow,
	index,
}: FollowItemProps) {
	const { _id, isFollowing } = user
	const [cacheVersion, setCacheVersion] = useState(0)

	const isNotSelf = currentUserId && _id !== currentUserId
	const shouldShowFollowButton = isNotSelf


	const displayInfo = {
		name: user.name || 'Unknown User',
		profilePicture: user.profilePicture
	}


	return (
		<Link href={`${Route.PROFILE}/${_id}`} passHref>
			<li className="flex items-center justify-between gap-4 px-5">
				<Avatar
					src={''}
					className="rounded-full font-bold w-12 h-12"
					isProfilePicture={true}
					quality={30}
					index={index}
				/>
				<span className="text-sm font-bold flex-1 text-left">{displayInfo.name}</span>
				{shouldShowFollowButton && (
					<Button
						variant="accent"
						size="sm"
						onClick={e => {
							e.preventDefault()
							e.stopPropagation()
							onFollow()
						}}
						className={cn({ 'bg-white text-blue border border-blue': isFollowing })}
					>
						{isFollowing ? 'Following' : 'Follow'}
					</Button>
				)}
			</li>
		</Link>
	)
})

type FollowingDialogProps = {
	open: boolean
	onOpenChange: () => void
	userId: string
	isCurrentUser: boolean
	defaultActiveTab: 'followers' | 'following'
	followersCount?: number
	followingCount?: number
	onFollowChange: () => void
}

const FollowingDialog = React.memo(function FollowingDialog({
	open,
	onOpenChange,
	onFollowChange,
	userId,
	defaultActiveTab,
	followersCount = 0,
	followingCount = 0,
}: FollowingDialogProps) {
	const [activeTab, setActiveTab] = useState<'followers' | 'following'>(defaultActiveTab)
	const [searchTerm, setSearchTerm] = useState('')
	const loadMoreRef = useRef<HTMLDivElement | null>(null)

	const getFollowersKey = (
		pageIndex: number,
		previousPageData: {
			data: (IUser & { isFollowing: boolean })[]
			pagination: { total: number; page: number; limit: number; hasNextPage?: boolean }
		} | null
	) => {
		if (!open || !userId) return null

		if (
			previousPageData &&
			(previousPageData.data.length < PAGE_SIZE || previousPageData.pagination.hasNextPage === false)
		)
			return null

		return [`followers-${userId}-followers`, pageIndex]
	}

	const getFollowingKey = (
		pageIndex: number,
		previousPageData: {
			data: (IUser & { isFollowing: boolean })[]
			pagination: { total: number; page: number; limit: number; hasNextPage?: boolean }
		} | null
	) => {
		if (!open || !userId) return null

		if (
			previousPageData &&
			(previousPageData.data.length < PAGE_SIZE || previousPageData.pagination.hasNextPage === false)
		)
			return null

		return [`followers-${userId}-following`, pageIndex]
	}

	// Separate SWR hooks for followers and following
	const followersResult = {
		data: [{ data: [], pagination: { total: 0, page: 1, limit: PAGE_SIZE, hasNextPage: false } }],
		size: 1,
		setSize: () => { },
		isValidating: false,
		isLoading: false,
		mutate: async () => { },
	} as any

	const followingResult = {
		data: [{ data: [], pagination: { total: 0, page: 1, limit: PAGE_SIZE, hasNextPage: false } }],
		size: 1,
		setSize: () => { },
		isValidating: false,
		isLoading: false,
		mutate: async () => { },
	} as any

	const {
		data,
		size,
		setSize,
		isValidating,
		isLoading,
	} = activeTab === 'followers' ? followersResult : followingResult

	useEffect(() => {
		if (open) {
			setActiveTab(defaultActiveTab)
		}
	}, [defaultActiveTab, open])

	useEffect(() => {
		setSize(1)
	}, [activeTab, setSize])

	const openConfirmDialog = useAppDialogsStore(state => state.setConfirmDialog)

	const users = data?.flatMap((item: any) => item.data) || []
	const pagination = data?.[0]?.pagination
	const lastPageData = data?.[data.length - 1]
	const hasData = data && data.length > 0
	const isInitialLoading = isLoading && !hasData
	const totalCount = pagination?.total ?? 0
	const hasMoreData = totalCount > users.length && lastPageData?.pagination?.hasNextPage !== false

	useEffect(() => {
		if (!loadMoreRef.current || !open || isInitialLoading || !hasMoreData) return

		const observer = new IntersectionObserver(
			entries => {
				if (entries[0].isIntersecting && !isValidating && !isLoading && hasMoreData) {
					setSize((prev: number) => prev + 1)
				}
			},
			{ threshold: 0.1, rootMargin: '20px' }
		)

		const currentRef = loadMoreRef.current
		if (currentRef) {
			observer.observe(currentRef)
		}

		return () => {
			if (currentRef) {
				observer.unobserve(currentRef)
			}
		}
	}, [size, isValidating, isLoading, setSize, open, isInitialLoading, hasMoreData])

	const handleFollow = useMemo(
		() => async (_id: string, _follow: boolean, _name: string) => {
			// TODO: Candidate will implement follow/unfollow
			onFollowChange()
		},
		[onFollowChange]
	)

	const filteredUsers = useMemo(() => {
		if (!searchTerm) return users
		const term = searchTerm.toLowerCase()
		return (users as any[]).filter((u: any) => (u.name || '').toLowerCase().includes(term))
	}, [users, searchTerm])

	const renderList = useCallback(
		(items: (IUser & { isFollowing: boolean })[], label: string) => {
			if (isInitialLoading) {
				return (
					<div className="flex justify-center items-center py-16">
						<CustomLoader speed={1} width={40} height={40} />
					</div>
				)
			}

			if (items.length === 0 && !searchTerm) {
				return <p className="text-sm text-muted-foreground text-center py-16">No {label} yet</p>
			}

			if (items.length === 0 && searchTerm) {
				return null
			}

			return (
				<ul className="flex flex-col gap-2 max-h-[220px] overflow-y-auto">

					{(isValidating || isLoading) && size > 1 && hasMoreData && (
						<div className="flex justify-center py-2">
							<CustomLoader speed={1} width={40} height={40} />
						</div>
					)}
					{hasMoreData && <div ref={loadMoreRef} className="h-1" />}
				</ul>
			)
		},
		[
			isInitialLoading,
			searchTerm,
			handleFollow,
			isValidating,
			isLoading,
			size,
			hasMoreData,
		]
	)


	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="flex flex-col pb-6 px-0 justify-center font-sans text-center w-[456px]">
				<Tabs
					defaultValue={defaultActiveTab}
					value={activeTab}
					onValueChange={value => setActiveTab(value as 'followers' | 'following')}
					className="w-full min-h-[272px] gap-6 px-1"
				>
					<div className="px-5">
						<TabsList className="flex justify-center w-full">
							<TabsTrigger value="followers" className="uppercase flex-1 pr-6">
								{`followers(${activeTab === 'followers' && totalCount >= 0 ? totalCount : followersCount})`}
							</TabsTrigger>
							<TabsTrigger value="following" className="uppercase flex-1">
								{`following(${activeTab === 'following' && totalCount >= 0 ? totalCount : followingCount})`}
							</TabsTrigger>
						</TabsList>
					</div>

					<div
						className="relative px-4 flex justify-center items-center border-gray-100 -mt-3 -mb-3"
						style={{ height: '56px' }}
					>
						<div className="relative w-full px-1">
							<SearchInput value={searchTerm} onChange={setSearchTerm} className="w-full" />
						</div>
					</div>

					<TabsContent value="followers" className="min-h-[220px]">
						{activeTab === 'followers' ? renderList(filteredUsers, 'followers') : null}
					</TabsContent>
					<TabsContent value="following" className="min-h-[220px]">
						{activeTab === 'following' ? renderList(filteredUsers, 'following') : null}
					</TabsContent>
				</Tabs>
			</DialogContent>
		</Dialog>
	)
})

export default FollowingDialog
