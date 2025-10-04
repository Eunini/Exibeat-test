import { useEffect, useState } from 'react'
import { ControllerRenderProps, FieldValues } from 'react-hook-form'

import { cn } from '@/lib/utils'
import { CheckIcon, ChevronDown, Plus } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from './button'
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from './command'
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from './dropdown-menu'
import { FormControl, FormDescription, FormItem, FormLabel } from './form'
import { Input } from './input'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import { SelectFiledOption } from './select'

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
	className?: string
	trigger?: React.ReactNode
	label?: React.ReactNode
	description?: React.ReactNode
	onBlur(): void
	placeholder?: string
	options: SelectFiledOption[]
	error?: boolean
	value: string[]
	onChange(values: string[]): void
	selectAll?: boolean
	searchable?: boolean
}

const MultiSelect = ({
	options,
	onChange,
	onBlur,
	value,
	selectAll = false,
	searchable = false,
}: SelectProps) => {
	const isControlled = typeof onChange === 'function'
	const [internalValue, setInternalValue] = useState<string[]>([])
	const [customInput, setCustomInput] = useState('')

	useEffect(() => {
		if (isControlled && Array.isArray(value)) {
			setInternalValue(value)
		}
	}, [value, isControlled])

	const selected = isControlled ? (value ?? []) : internalValue

	const isCustom = (val: string) => !options.find(opt => opt.value === val)

	const updateValue = (newValue: string[]) => {
		const unique = Array.from(new Set(newValue))
		if (isControlled) {
			onChange(unique)
		} else {
			setInternalValue(unique)
		}
		onBlur?.()
	}

	const handleChange = (optionValue: string) => {
		const isAlreadySelected = selected.includes(optionValue)
		const newValue = isAlreadySelected
			? selected.filter(v => v !== optionValue)
			: [...selected, optionValue]

		updateValue(newValue)
	}

	const handleSelectAll = () => {
		const customValues = selected.filter(isCustom)
		const baseValues = options.map(opt => opt.value)
		const allSelected = selected.filter(v => !isCustom(v)).length === options.length

		const newValue = allSelected ? [...customValues] : [...baseValues, ...customValues]
		updateValue(newValue)
	}

	const handleCustomInputSubmit = () => {
		const trimmed = customInput.trim()
		if (!trimmed) return

		const normalized = trimmed.toLowerCase()

		const customValues = selected.filter(isCustom).map(val => val.toLowerCase())

		if (customValues.includes(normalized)) {
			toast(`"${trimmed}" is already in your selection.`)
			setCustomInput('')
			return
		}

		updateValue([...selected, trimmed])
		setCustomInput('')
	}

	const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			e.preventDefault()
			handleCustomInputSubmit()
		}
	}

	const isSelected = (val: string) => selected.includes(val)

	const selectedLabels = options
		.filter(option => selected.includes(option.value))
		.map(option => option.label)

	const customValues = selected.filter(isCustom)

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild className="w-full bg-transparent">
				<Button variant="outline" className="w-full flex items-center justify-between truncate">
					<span className="truncate">
						{[...selectedLabels, ...customValues].join(', ') || 'Select...'}
					</span>
					<ChevronDown className="h-4 w-4 opacity-50" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				avoidCollisions
				side="bottom"
				className="w-56 pointer-events-auto"
				onCloseAutoFocus={e => e.preventDefault()}
			>
				{selectAll && (
					<DropdownMenuCheckboxItem
						onSelect={e => e.preventDefault()}
						checked={selected.filter(v => !isCustom(v)).length === options.length}
						onCheckedChange={handleSelectAll}
					>
						All
					</DropdownMenuCheckboxItem>
				)}

				{options.map(({ value, label, props }) => (
					<DropdownMenuCheckboxItem
						key={value}
						checked={isSelected(value)}
						onCheckedChange={() => handleChange(value)}
						{...props}
						onSelect={e => e.preventDefault()}
						onBlur={() => {
							requestAnimationFrame(() => {
								const active = document.activeElement
								const isInsideDropdown = active && active.closest('[data-radix-popper-content-wrapper]')
								if (!isInsideDropdown) {
									handleCustomInputSubmit()
								}
							})
						}}
					>
						{label}
					</DropdownMenuCheckboxItem>
				))}

				{searchable && (
					<div className="p-2">
						<FormLabel>Other</FormLabel>
						<Input
							value={customInput}
							onChange={e => setCustomInput(e.target.value)}
							onKeyDown={handleInputKeyDown}
							onBlur={handleCustomInputSubmit}
							placeholder="Type and press Enter"
						/>
					</div>
				)}
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

interface SelectFiledProps {
	className?: string
	trigger?: React.ReactNode
	label?: React.ReactNode
	description?: React.ReactNode
	placeholder?: string
	options: SelectFiledOption[]
	error?: boolean
	field: ControllerRenderProps<FieldValues, string>
	isRequired?: boolean
	searchable?: boolean
	creatable?: boolean
	disabled?: boolean
}

const MultiSelectField: React.FC<SelectFiledProps> = ({
	label,
	field,
	options,
	className,
	description,
	searchable = false,
}) => (
	<FormItem className={cn({ [`${className}`]: className })}>
		{label && <FormLabel>{label}</FormLabel>}
		<FormControl>
			<MultiSelect options={options} {...field} searchable={searchable} />
		</FormControl>
		{description && <FormDescription>{description}</FormDescription>}
	</FormItem>
)

const Combobox: React.FC<SelectFiledProps> = ({
	label,
	field,
	options,
	className,
	placeholder,
	creatable = false,
	searchable = false,
}) => {
	const selected = Array.isArray(field.value) ? field.value : []
	const [customInput, setCustomInput] = useState('')
	const [showCustomInput, setShowCustomInput] = useState(false)
	const [searchQuery, setSearchQuery] = useState('')

	const isGenreOrMood =
		label?.toString().toLowerCase().includes('genre') ||
		label?.toString().toLowerCase().includes('mood') ||
		creatable
	const customLabel = creatable ? `Add ${customInput}` : 'add your own'

	const capitalizeFirstLetter = (str: string) => {
		if (!str) return str
		return str.charAt(0).toUpperCase() + str.slice(1)
	}

	const filteredOptions = options.filter(option =>
		option?.label?.toLowerCase().includes(searchQuery.toLowerCase())
	)

	const exactMatch = options.find(
		option => option?.label?.toLowerCase() === searchQuery.toLowerCase()
	)

	const showAddCustomOption = isGenreOrMood && searchQuery.trim() && !exactMatch

	const handleChange = (optionValue: string) => {
		const newValue: string[] = selected.includes(optionValue)
			? selected.filter((v: string) => v !== optionValue)
			: [...selected, optionValue]

		field.onChange?.(newValue)
		field.onBlur?.()
	}

	const handleAddCustom = (customValue?: string) => {
		const valueToAdd = capitalizeFirstLetter((customValue || customInput).trim())
		if (valueToAdd && !selected.includes(valueToAdd)) {
			const newValue = [...selected, valueToAdd]
			field.onChange?.(newValue)
			field.onBlur?.()
			setCustomInput('')
			setShowCustomInput(false)
			setSearchQuery('')
		}
	}

	const handleAddFromSearch = () => {
		if (searchQuery.trim() && !exactMatch) {
			handleAddCustom(searchQuery.trim())
		}
	}

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter') {
			e.preventDefault()
			if (showCustomInput) {
				handleAddCustom()
			} else if (showAddCustomOption) {
				handleAddFromSearch()
			}
		} else if (e.key === 'Escape') {
			setCustomInput('')
			setShowCustomInput(false)
			setSearchQuery('')
		}
	}

	const isSelected = (val: string) => selected.includes(val)

	return (
		<Popover>
			<PopoverTrigger asChild>
				<FormControl>
					<Button
						variant="outline"
						role="combobox"
						disabled={field.disabled}
						className={cn(
							'w-full flex items-center justify-between truncate text-[#121217] font-normal',
							className
						)}
					>
						<span className="truncate">
							{selected.length > 0
								? options
										.filter(option => selected.includes(option.value))
										.map(option => option.label)
										.concat(
											selected
												.filter((val: string) => !options.some(opt => opt.value === val))
												.map((val: string) => val)
										)
										.join(', ')
								: (placeholder ?? 'Select...')}
						</span>
						<ChevronDown className="h-4 w-4 opacity-50" />
					</Button>
				</FormControl>
			</PopoverTrigger>
			<PopoverContent className="p-0 z-[50] pointer-events-auto w-(--radix-popover-trigger-width)">
				<Command>
					{/* <div className="flex items-center border-b px-3">
						<Input
							placeholder={label ? `Search ${label?.toString().toLowerCase()}...` : ''}
							value={searchQuery}
							onChange={e => setSearchQuery(e.target.value)}
							onKeyDown={handleKeyDown}
							className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-sm h-8"
						/>
					</div> */}
					{searchable && (
						<div className="flex items-center border-b px-3">
							<Input
								placeholder={label ? `Search ${label?.toString().toLowerCase()}...` : ''}
								value={searchQuery}
								onChange={e => setSearchQuery(e.target.value)}
								onKeyDown={handleKeyDown}
								className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-sm h-8"
							/>
						</div>
					)}
					<CommandList>
						<CommandEmpty>{searchQuery ? 'No matches found' : 'Not found'}</CommandEmpty>
						<CommandGroup>
							{filteredOptions.map(({ value, label, props }) => (
								<CommandItem
									value={label}
									key={value}
									{...props}
									onMouseDown={e => e.preventDefault()}
									onSelect={() => handleChange(value)}
								>
									<span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center rounded-[3px] border border-input">
										<CheckIcon
											strokeWidth="3"
											className={cn(
												'text-blue ml-auto size-3',
												isSelected(value) ? 'opacity-100' : 'opacity-0'
											)}
										/>
									</span>
									{label}
								</CommandItem>
							))}

							{selected
								.filter((val: string) => !options.some(opt => opt.value === val))
								.filter((customValue: string) =>
									customValue.toLowerCase().includes(searchQuery.toLowerCase())
								)
								.map((customValue: string) => (
									<CommandItem
										value={customValue}
										key={customValue}
										onMouseDown={e => e.preventDefault()}
										onSelect={() => handleChange(customValue)}
									>
										<span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center rounded-[3px] border border-input">
											<CheckIcon strokeWidth="3" className="text-blue ml-auto size-3 opacity-100" />
										</span>
										{customValue}
									</CommandItem>
								))}

							{showAddCustomOption && (
								<>
									<DropdownMenuSeparator className="my-1" />
									<CommandItem
										onMouseDown={e => e.preventDefault()}
										onSelect={handleAddFromSearch}
										className="cursor-pointer pl-8"
									>
										<span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center rounded-[3px]">
											<Plus className="h-3 w-3" />
										</span>
										<span className="font-bold">
											{customLabel + ':'}{' '}
											{searchQuery.length > 20 ? searchQuery.slice(0, 20) + '...' : searchQuery}
										</span>
									</CommandItem>
								</>
							)}

							{isGenreOrMood && !searchQuery && (
								<>
									<DropdownMenuSeparator className="my-1" />
									{!showCustomInput ? (
										<CommandItem
											onMouseDown={e => e.preventDefault()}
											onSelect={() => setShowCustomInput(true)}
											className="cursor-pointer bg-grey-lighter pl-8"
										>
											<span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center rounded-[3px]">
												<Plus className="h-3 w-3" />
											</span>
											add your own
										</CommandItem>
									) : (
										<div className="p-2">
											<Input
												placeholder={`Enter custom ${label?.toString().toLowerCase()}`}
												value={customInput}
												onChange={e => setCustomInput(e.target.value)}
												onKeyDown={handleKeyDown}
												onBlur={() => {
													if (!customInput.trim()) {
														setShowCustomInput(false)
													}
												}}
												autoFocus
												className="text-sm"
											/>
											<div className="flex gap-1 mt-2">
												<Button
													size="sm"
													variant="outline"
													className="text-xs h-6"
													onClick={() => handleAddCustom()}
													disabled={!customInput.trim()}
												>
													Add
												</Button>
												<Button
													size="sm"
													variant="ghost"
													className="text-xs h-6"
													onClick={() => {
														setCustomInput('')
														setShowCustomInput(false)
													}}
												>
													Cancel
												</Button>
											</div>
										</div>
									)}
								</>
							)}
						</CommandGroup>
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	)
}

export { MultiSelect, MultiSelectField, Combobox }
