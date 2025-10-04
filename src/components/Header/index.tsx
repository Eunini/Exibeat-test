'use client'

import { cn } from '@/lib/utils'
import LogoBetaIcon from '@/sources/images/icons/LogoBetaIcon'
import { Route } from '@/utils/routes'
import Link from 'next/link'
import useUserStore from '@/store/user'

import SearchBar from './SearchBar'
import AuthorizedHeader from './authorized-header'

export default function Header({ transparent = false }) {
	const user = useUserStore(state => state.user)

	return (
		<header
			className={cn('bg-black w-full items-center pr-6 font-sans fixed top-0 left-0 z-50', { 'bg-transparent': transparent })}
		>
			<nav className="flex justify-between items-center">
				<Link href={`${Route.PROFILE}`} prefetch={false}>
					<LogoBetaIcon width={150} height={64} transparent={transparent} />
				</Link>
				<SearchBar />
				<AuthorizedHeader />
			</nav>
		</header>
	)
}
