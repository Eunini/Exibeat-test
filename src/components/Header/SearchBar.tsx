'use client'

import React, { useEffect, useRef, useState } from 'react'

import Avatar from '@/components/Avatar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { IUser } from '@/models/user'
import { getOtherUsers } from '@/lib/mockData'
import useUserStore from '@/store/user'
import { Search, X } from 'lucide-react'
import Link from 'next/link'
import useSWR from 'swr'

type SearchResult = IUser & {
	isFollowing: boolean
	displayName?: string
	djProfile?: { name?: string; profilePicture?: string }
	producerProfile?: { name?: string; profilePicture?: string }
}

export default function SearchBar(): React.ReactElement {
	const [active, setActive] = useState<boolean>(false)
	const [value, setValue] = useState<string>('')
	const [results, setResults] = useState<SearchResult[]>([])
	const containerRef = useRef<HTMLDivElement | null>(null)
	const inputRef = useRef<HTMLInputElement | null>(null)
	const currentUserId = useUserStore.getState().user?._id

	// Use mock search by filtering mock users
	const { data, error } = useSWR(
		value.trim() ? ['search-users', value] : null,
		([, query]) => {
			const q = String(query).toLowerCase()
			return {
				data: getOtherUsers().filter(u => (u.name || '').toLowerCase().includes(q)),
			}
		},
		{
			revalidateOnFocus: false,
			dedupingInterval: 1000,
			keepPreviousData: true,
		}
	)

	useEffect(() => {
		if (data?.data) {
			setResults(data.data as SearchResult[])
		}
	}, [data])

	// focus input when active
	useEffect(() => {
		if (active) inputRef.current?.focus()
	}, [active])

	// close on outside click
	useEffect(() => {
		const handlePointerDown = (event: PointerEvent) => {
			const target = event.target as Node | null
			if (!containerRef.current || !target) return
			// if the click/tap was outside the search container -> close
			if (!containerRef.current.contains(target)) {
				setActive(false)
				setValue('')
				setResults([])
			}
		}

		document.addEventListener('pointerdown', handlePointerDown, true)

		return () => {
			document.removeEventListener('pointerdown', handlePointerDown, true)
		}
	}, [])

	const escapeForRegex = (s: string) => {
		if (!s) return ''
		const specials = new Set([
			'-',
			'/',
			'\\',
			'^',
			'$',
			'*',
			'+',
			'?',
			'.',
			'(',
			')',
			'|',
			'[',
			']',
			'{',
			'}',
		])
		let out = ''
		for (const ch of s) {
			out += specials.has(ch) ? `\\${ch}` : ch
		}
		return out
	}

	const highlight = (text: string, q: string): React.ReactNode => {
		if (!q) return text
		const escaped = escapeForRegex(q)
		let re: RegExp
		try {
			re = new RegExp(escaped, 'ig')
		} catch (err) {
			console.error(err)
			return text
		}

		const parts: React.ReactNode[] = []
		let lastIndex = 0
		let match: RegExpExecArray | null

		while ((match = re.exec(text)) !== null) {
			const start = match.index
			const end = re.lastIndex
			if (start > lastIndex) parts.push(text.slice(lastIndex, start))
			parts.push(
				<span key={`${start}-${end}`} className="font-extrabold">
					{text.slice(start, end)}
				</span>
			)
			lastIndex = end
			if (re.lastIndex === match.index) re.lastIndex++
		}

		if (lastIndex < text.length) parts.push(text.slice(lastIndex))
		return <>{parts}</>
	}

	const handleFollowToggle = async (
		e: React.MouseEvent,
		userId: string,
		isFollowing: boolean,
		idx: number
	) => {
		e.preventDefault()
		e.stopPropagation()

		setResults(prev => {
			const copy = [...prev]
			const existing = copy[idx]
			if (!existing || typeof existing !== 'object') return prev
			copy[idx] = { ...existing, isFollowing: !isFollowing }
			return copy
		})

		try {
			// TODO: Candidate will implement follow/unfollow API
		} catch (err) {
			console.error(err)
			setResults(prev => {
				const copy = [...prev]
				const existing = copy[idx]
				if (!existing || typeof existing !== 'object') return prev
				copy[idx] = { ...existing, isFollowing }
				return copy
			})
		}
	}

	// Dropdown shows only when there's text and the input is active (same UX)
	const showDropdown = active && value.trim().length > 0

	const closeDropdownAndResetIfEmpty = () => {
		if (!value.trim()) setActive(false)
		setResults([])
	}

	const closeDropdownImmediate = () => {
		setActive(false)
		setValue('')
		setResults([])
	}

	return (
		<>
			{active && value.trim().length > 0 && (
				<div className="fixed inset-0 bg-black/60 z-0 pointer-events-none" />
			)}

			{/* Container */}
			<div
				ref={containerRef}
				className="relative flex items-center justify-center min-w-0 px-3"
				style={{
					height: '40px',
					width: '600px',
					zIndex: 10,
					backgroundColor: '#1D1D1D',
				}}
			>
				<input
					ref={inputRef}
					value={value}
					onChange={e => {
						setValue(e.target.value)
						if (!active) setActive(true)
					}}
					placeholder={'Search for an artist'}
					className="flex-1 bg-transparent outline-none text-white placeholder-[#6C6C89] text-[14px] min-w-0 pl-2.5"
					onFocus={() => setActive(true)}
					onBlur={() => {
						// only clear active if there is no typed text
						if (!value.trim()) setActive(false)
					}}
					onKeyDown={e => {
						if (e.key === 'Escape') {
							setValue('')
							setResults([])
							inputRef.current?.blur()
							setActive(false)
						}
					}}
					aria-label="Site search"
				/>

				<button
					type="button"
					onClick={() => {
						if (!active) {
							inputRef.current?.focus()
							setActive(true)
							return
						}

						if (!value.trim()) {
							setResults([])
							setActive(false)
							inputRef.current?.blur()
						} else {
							setValue('')
							setResults([])
							inputRef.current?.focus()
						}
					}}
					className="p-1 ml-2.5"
					aria-label={active ? (value.trim() ? 'Clear search' : 'Deactivate search') : 'Focus search'}
				>
					{active ? (
						<X size={20} className="text-white hover:text-[#6C6C89] cursor-pointer" />
					) : (
						<Search size={20} className="text-white hover:text-[#6C6C89] cursor-pointer" />
					)}
				</button>

				{showDropdown && (
					<div
						className="absolute z-30"
						style={{ top: '48px', left: '50%', transform: 'translateX(-50%)', minWidth: 0 }}
						onClick={closeDropdownAndResetIfEmpty}
					>
						<div className="bg-[#1D1D1D] shadow-lg w-[600px] max-h-[320px] overflow-y-auto rounded-md">
							{error && <div className="py-3 text-[14px] text-[#6C6C89] text-center">Search failed</div>}

							{!error && results.length === 0 && value.trim() && (
								<div className="py-6 flex items-center justify-center">
									<span className="text-[14px] text-[#6C6C89]">No results</span>
								</div>
							)}

							{results.length > 0 && (
								<ul>
									{results.map((user: SearchResult, idx: number) => {
										const displayName = user.displayName || user.name || ''
										const avatarSrc = user.profilePicture || ''
										return (
											<li key={user._id} className="px-4 py-1.5">
												<div className="flex items-center gap-4 w-full">
													<Link
														href={`/profile/${user._id}`}
														/* If user ctrl/cmd-clicks = don't close and open new tab:. */
														onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
															if (e.ctrlKey || e.metaKey || e.button === 1) {
																e.stopPropagation()
																return
															}
															closeDropdownImmediate()
														}}
														className="flex items-start gap-4 flex-1 min-w-0"
													>
														<Avatar
															src={avatarSrc}
															isProfilePicture={true}
															width={48}
															height={48}
															className="rounded-full w-12 h-12"
															index={idx}
														/>

														<div className="flex-1 min-w-0">
															<div className="flex items-center justify-between gap-4">
																<div className="truncate text-[14px] text-white">
																	{highlight(displayName, value)}
																</div>
															</div>

															<div className="text-[13px] text-white truncate">
																{user.city ? user.city : ''}
																{user.city && user.country ? ', ' : ''}
																{user.country ? user.country : ''}
															</div>
														</div>
													</Link>

													{currentUserId && currentUserId !== user._id && (
														<div className="ml-3 flex-shrink-0">
															<Button
																variant="accent"
																size="sm"
																onClick={e => handleFollowToggle(e, user._id, !!user.isFollowing, idx)}
																className={cn('w-[96px] h-[24px] justify-center', {
																	'bg-white text-blue border border-blue': user.isFollowing,
																})}
															>
																{user.isFollowing ? 'Following' : 'Follow'}
															</Button>
														</div>
													)}
												</div>
											</li>
										)
									})}
								</ul>
							)}
						</div>
					</div>
				)}
			</div>
		</>
	)
}
