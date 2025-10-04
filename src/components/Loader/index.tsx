import { cn } from '@/lib/utils'

interface Props {
	className?: string
}

const Loader = ({ className }: Props) => {
	return (
		<div className={cn('flex flex-col items-center space-y-4', className)}>
			<div className="w-6 h-6 border-4 border-transparent border-t-blue rounded-full animate-spin"></div>
		</div>
	)
}

export default Loader
