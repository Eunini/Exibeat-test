'use client'

import * as React from 'react'
import { DayPicker } from 'react-day-picker'
import { ControllerRenderProps, FieldValues } from 'react-hook-form'

import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import { CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react'

import { FormControl, FormDescription, FormItem, FormLabel } from './form'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
	return (
		<DayPicker
			weekStartsOn={1}
			showOutsideDays={showOutsideDays}
			className={cn('p-3', className)}
			classNames={{
				months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
				month: 'space-y-4',
				caption: 'flex justify-center pt-1 relative items-center',
				caption_label: 'text-sm font-normal',
				nav: 'space-x-1 flex items-center',
				nav_button: cn(
					buttonVariants({ variant: 'outline' }),
					'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100'
				),
				nav_button_previous: 'absolute left-1 border-0 text-black',
				nav_button_next: 'absolute right-1 border-0 text-black',
				table: 'w-full border-collapse space-y-1',
				head_row: 'flex',
				head_cell: 'text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]',
				row: 'flex w-full mt-2',
				cell: cn(
					'relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([aria-selected])]:bg-accent [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected].day-range-end)]:rounded-r-md',
					props.mode === 'range'
						? '[&:has(>.day-range-end)]:rounded-r-md [&:has(>.day-range-start)]:rounded-l-md first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md'
						: '[&:has([aria-selected])]:rounded-md'
				),
				day: cn(
					buttonVariants({ variant: 'ghost' }),
					'h-8 w-8 p-0 font-normal aria-selected:opacity-100 disabled:bg-transparent disabled:cursor-not-allowed'
				),
				day_range_start: 'day-range-start',
				day_range_end: 'day-range-end',
				day_selected:
					'bg-blue text-white hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground',
				day_today: 'bg-grey-dark text-white',
				day_outside:
					'day-outside text-muted-foreground aria-selected:bg-accent/50 aria-selected:text-muted-foreground',
				day_disabled: 'text-muted-foreground opacity-50',
				day_range_middle: 'aria-selected:bg-accent aria-selected:text-accent-foreground',
				day_hidden: 'invisible',
				...classNames,
			}}
			components={{
				IconLeft: ({ className, ...props }) => (
					<ChevronLeft className={cn('h-4 w-4', className)} {...props} />
				),
				IconRight: ({ className, ...props }) => (
					<ChevronRight className={cn('h-4 w-4', className)} {...props} />
				),
			}}
			{...props}
		/>
	)
}
Calendar.displayName = 'Calendar'

interface SelectDateProps {
	value: Date | undefined
	onChange: (value: Date | undefined) => void
	className?: string
}
const SelectDate: React.FC<SelectDateProps> = ({ value, onChange, className }) => {
	const [isOpen, setIsOpen] = React.useState(false)

	return (
		<Popover open={isOpen} onOpenChange={setIsOpen}>
			<PopoverTrigger asChild>
				<button
					onClick={() => setIsOpen(prev => !prev)}
					className="flex items-center gap-2 border p-2 rounded-md"
				>
					<CalendarIcon className="w-5 h-5" />
					{value ? format(value, 'dd/MM/yyyy') : 'Select Date'}
				</button>
			</PopoverTrigger>

			<PopoverContent align="start" className={className}>
				<Calendar
					selected={value}
					onSelect={(date: Date | undefined) => {
						onChange(date)
						setIsOpen(false)
					}}
					className="rounded-md shadow-md bg-white p-2"
				/>
			</PopoverContent>
		</Popover>
	)
}

export function DatePicker() {
	const [date, setDate] = React.useState<Date>()

	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button
					variant={'outline'}
					className={cn(
						'w-[280px] justify-start text-left font-normal',
						!date && 'text-muted-foreground'
					)}
				>
					<CalendarIcon className="mr-2 h-4 w-4" />
					{date ? format(date, 'PPP') : <span>Pick a date</span>}
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-auto p-0">
				<Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
			</PopoverContent>
		</Popover>
	)
}

interface SelectDateFieldProps {
	field: ControllerRenderProps<FieldValues, string>
	label?: string
	description?: string
	placeholder?: string
	className?: string
}

const SelectDateField: React.FC<SelectDateFieldProps> = ({
	label,
	field,
	className,
	description,
}) => {
	const [isOpen, setIsOpen] = React.useState(false)
	return (
		<FormItem className={cn('w-full', className)}>
			{label && <FormLabel>{label}</FormLabel>}
			<Popover open={isOpen} onOpenChange={setIsOpen}>
				<FormControl>
					<PopoverTrigger asChild>
						<Button
							variant="outline"
							className={cn(
								'h-9 w-full rounded-sm border border-input bg-transparent px-3 py-1 shadow-xs transition-[color,box-shadow] justify-start text-left font-normal',
								'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[1px]',
								!field.value && 'text-muted-foreground'
							)}
						>
							<CalendarIcon className="h-4 w-4 mr-2" />
							{field.value ? format(field.value, 'dd/MM/yyyy') : ''}
						</Button>
					</PopoverTrigger>
				</FormControl>
				<PopoverContent
					onClick={e => e.stopPropagation()}
					onMouseDown={e => e.stopPropagation()}
					align="start"
					className="bg-white rounded-lg p-1 w-max pointer-events-auto"
				>
					<Calendar
						mode="single"
						selected={field.value}
						onSelect={date => {
							field.onChange(date)
							setIsOpen(false)
						}}
						initialFocus
						disabled={{ before: new Date(new Date().setDate(new Date().getDate())) }}
					/>
				</PopoverContent>
			</Popover>
			{description && <FormDescription>{description}</FormDescription>}
		</FormItem>
	)
}

export { Calendar, SelectDate, SelectDateField }
