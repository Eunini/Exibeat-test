'use client'

import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { cn } from '@/lib/utils'

import { Button, ButtonProps } from '../ui/button'

type Props = {
	link: string
	className?: string
} & ButtonProps

const CopyButton = ({ link, className, ...props }: Props) => {
	const { copiedLinks, copyToClipboard } = useCopyToClipboard()

	return (
		<Button
			onClick={() => copyToClipboard(link)}
			size="sm"
			className={cn('text-xs font-bold py-1 leading-0', className)}
			{...props}
		>
			{copiedLinks[link] ? 'Link copied' : 'Copy link'}
		</Button>
	)
}

export default CopyButton
