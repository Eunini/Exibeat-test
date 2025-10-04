'use client'

import { cn } from '@/lib/utils'
import defaultProfileImage from '@/sources/images/defaultProfilePicture.jpg'
import defaultTrackRequest from '@/sources/images/defaultTrackRequest.jpg'
import Image from 'next/image'
import { useState, useEffect } from 'react'

const Avatar = ({
	src,
	className,
	isProfilePicture = true,
	priority: explicitPriority,
	index,
	cacheBuster,
	...props
}: {
	src?: string
	className?: string
	isProfilePicture?: boolean
	priority?: boolean
	index?: number
	entityId?: string
	cacheBuster?: number // For forcing cache refresh
	alt?: string
	width?: number
	height?: number
	quality?: number
}) => {
	const [imageError, setImageError] = useState(false)
	const [isLoaded, setIsLoaded] = useState(false)
	const [currentSrc, setCurrentSrc] = useState(src)

	const shouldPrioritize = explicitPriority ?? (typeof index === 'number' && index < 5)

	const safeSrc = typeof src === 'string' && src.trim() !== '' ? src : undefined
	const fallbackSrc = isProfilePicture ? defaultProfileImage : defaultTrackRequest

	const imageWidth = props.width || 40
	const imageHeight = props.height || 40
	const optimalQuality = props.quality
	useEffect(() => {
		if (src !== currentSrc) {
			setCurrentSrc(src)
			setImageError(false)
			setIsLoaded(false)
		}
	}, [src])

	const processedSrc = cacheBuster && safeSrc
	const finalSrc = imageError ? fallbackSrc : (processedSrc || fallbackSrc)


	const handleImageError = () => {
		if (processedSrc && !imageError) {
			setImageError(true)
		}
	}

	const handleImageLoad = () => {
		setIsLoaded(true)
		setImageError(false)
	}

	return (
		<Image
			src={finalSrc}
			alt={props.alt || "avatar"}
			width={imageWidth}
			height={imageHeight}
			className={cn(
				'aspect-square object-cover transition-opacity duration-200',
				isLoaded ? 'opacity-100' : 'opacity-0',
				className
			)}
			priority={shouldPrioritize}
			// placeholder="blur"
			unoptimized={finalSrc === processedSrc && (processedSrc?.startsWith('blob:') || processedSrc?.startsWith('data:'))}
			onLoad={handleImageLoad}
			onError={handleImageError}
			quality={optimalQuality}
		/>
	)
}

export default Avatar
