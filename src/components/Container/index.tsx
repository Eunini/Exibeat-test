import React, { PropsWithChildren } from 'react'

import { cn } from '@/lib/utils'

const Container: React.FC<
	React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> & PropsWithChildren
> = ({ children, className, ...rest }) => {
	return (
		<div className={cn('max-w-[1440px]', className)} {...rest}>
			{children}
		</div>
	)
}

export default Container
