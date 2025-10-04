import React from 'react'

import { cn } from '@/lib/utils'
import BandcampIcon from '@/sources/images/icons/BandCampIcon'
import InstagramIcon from '@/sources/images/icons/InstagramIcon'
import SoundcloudIcon from '@/sources/images/icons/SoundcloudIcon'
import Link from 'next/link'

type Props = {
	bandCampLink?: string
	soundcloudLink?: string
	instagramLink?: string
	className?: string
}

const SocialMedia = ({ bandCampLink, soundcloudLink, instagramLink, className }: Props) => {
	return (
		<div className={cn('flex mt-4 md:mt-0 gap-4 ml-auto mb-auto', className)}>
			{bandCampLink ? (
				<Link
					href={bandCampLink}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Soundcloud Profile"
					className="hover:opacity-80 transition"
				>
					<BandcampIcon />
				</Link>
			) : (
				<span className="opacity-50 cursor-not-allowed">
					<BandcampIcon />
				</span>
			)}
			{soundcloudLink ? (
				<Link
					href={soundcloudLink}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Soundcloud Profile"
					className="hover:opacity-80 transition"
				>
					<SoundcloudIcon />
				</Link>
			) : (
				<span className="opacity-50 cursor-not-allowed">
					<SoundcloudIcon />
				</span>
			)}

			{instagramLink ? (
				<Link
					href={instagramLink}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Instagram Profile"
					className="hover:opacity-80 transition"
				>
					<InstagramIcon />
				</Link>
			) : (
				<span className="opacity-50 cursor-not-allowed">
					<InstagramIcon />
				</span>
			)}
		</div>
	)
}

export default SocialMedia
