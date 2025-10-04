import React from 'react'

import greenBlueBackground from '@/sources/images/greenBlueBackground.jpg'
import LogoBetaIcon from '@/sources/images/icons/LogoBetaIcon'
import '@/sources/styles/globals.css'
import { Route } from '@/utils/routes'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
	title: 'Exibeat',
	description: 'Exibeat | Portal',
}

export default function Layout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<>
			<div className="fixed inset-0 -z-50">
				<Image
					src={greenBlueBackground}
					alt="background"
					fill
					className="object-cover object-top"
					placeholder='blur'
					priority
				/>
			</div>
			<header className="bg-transparent w-full items-center pr-6 font-sans">
				<nav className="flex justify-between items-center">
					<Link href={Route.HOME}>
						<LogoBetaIcon width={150} height={64} transparent={true} />
					</Link>
				</nav>
			</header>
			{children}
		</>
	)
}
