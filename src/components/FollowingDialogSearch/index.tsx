import React from 'react'

import { Input } from '@/components/ui/input'
import { Search, X } from 'lucide-react'

type Props = {
	value: string
	onChange: (val: string) => void
	placeholder?: string
	className?: string
	clearable?: boolean
}

const SearchInput: React.FC<Props> = React.memo(function SearchInput({
	value,
	onChange,
	placeholder,
	className = '',
	clearable = true,
}: Props) {
	const handleClear = (e?: React.MouseEvent) => {
		if (e) {
			e.preventDefault()
			e.stopPropagation()
		}
		onChange('')
	}

	return (
		<div className={`relative ${className}`}>
			<Search className="absolute ml-3 top-1/2 transform -translate-y-1/2 w-4 text-gray-900 z-10" />

			<Input
				value={value}
				onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
				placeholder={placeholder}
				className="px-10 bg-[#F7F7F8] border-none focus:border-none focus:ring-0 rounded-xl"
				style={{ height: '32px' }}
			/>

			{clearable && value && (
				<button
					onClick={handleClear}
					className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-900 hover:text-gray-600 transition-colors cursor-pointer"
					type="button"
				>
					<X className="w-4 h-4" />
				</button>
			)}
		</div>
	)
})
export default SearchInput
