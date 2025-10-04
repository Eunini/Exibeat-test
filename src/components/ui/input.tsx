import * as React from 'react'

import { cn } from '@/lib/utils'
import CloseEyeIcon from '@/sources/images/icons/CloseEyeIcon'
import EyeIcon from '@/sources/images/icons/EyeIcon'

interface Props extends React.ComponentProps<'input'> {
	icon?: React.ReactNode
	onIconClick?: React.MouseEventHandler<HTMLButtonElement>
}

function Input({ className, icon, onIconClick, ...props }: Props) {
	return (
		<div className="relative w-full">
			<input
				data-slot="input"
				className={cn(
					'file:text-foreground placeholder:text-muted-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-sm border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
					'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[1px]',
					'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
					{ 'pr-10': icon },
					className
				)}
				{...props}
				value={props?.value ?? ''}
			/>
			<button
				type="button"
				className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
				onClick={onIconClick}
			>
				{icon}
			</button>
		</div>
	)
}

function PasswordInput({ type = 'password', ...props }: Props) {
	const [inputType, setInputType] = React.useState(type)

	const togglePasswordVisibility = () => {
		setInputType(inputType === 'password' ? 'text' : 'password')
	}

	return (
		<Input
			onIconClick={togglePasswordVisibility}
			type={inputType}
			icon={inputType === 'password' ? <EyeIcon /> : <CloseEyeIcon />}
			{...props}
		/>
	)
}

interface NumberRangeInputProps extends Omit<React.ComponentProps<'input'>, 'onChange' | 'value'> {
	value?: string
	onChange?: (value: string) => void
}

const NumberRangeInput: React.FC<NumberRangeInputProps> = ({ value = '', onChange, ...props }) => {
	const [inputValue, setInputValue] = React.useState<string>(value)

	React.useEffect(() => {
		setInputValue(value)
	}, [value])

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		let input = e.target.value
		input = input.replace(/[^0-9\s-]/g, '')
		input = input.replace(/\s+/g, '-')

		if (input.startsWith('-')) {
			input = input.slice(1)
		}
		const dashIndex = input.indexOf('-')
		if (dashIndex !== -1) {
			input = input.slice(0, dashIndex + 1) + input.slice(dashIndex + 1).replace(/[-\s]/g, '')
		}

		setInputValue(input)
		if (onChange) {
			onChange(input)
		}
	}

	return <Input value={inputValue} onChange={handleInputChange} {...props} />
}

export { Input, PasswordInput, NumberRangeInput }
