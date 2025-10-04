'use client'

import * as React from 'react'
import { ControllerRenderProps, FieldValues } from 'react-hook-form'

import { cn } from '@/lib/utils'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { CircleIcon } from 'lucide-react'

import { FormControl, FormDescription, FormItem, FormLabel } from './form'
import { Label } from './label'

function RadioGroup({
	className,
	...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
	return (
		<RadioGroupPrimitive.Root
			data-slot="radio-group"
			className={cn('grid gap-3', className)}
			{...props}
		/>
	)
}

function RadioGroupItem({
	className,
	...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
	return (
		<RadioGroupPrimitive.Item
			data-slot="radio-group-item"
			className={cn(
				'data-[state=checked]:border-blue border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
				className
			)}
			type="button"
			{...props}
		>
			<RadioGroupPrimitive.Indicator
				data-slot="radio-group-indicator"
				className="relative flex items-center justify-center"
			>
				<CircleIcon className="fill-blue absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" />
			</RadioGroupPrimitive.Indicator>
		</RadioGroupPrimitive.Item>
	)
}

interface Option {
	label: string
	value: string
}

function RadioGroupField({
	className,
	label,
	field,
	options,
	description,
}: {
	className?: string
	label?: React.ReactNode
	description?: React.ReactNode
	field: ControllerRenderProps<FieldValues, string>
	options: Option[]
}) {
	return (
		<FormItem className={cn('flex flex-col gap-2 p-2 bg-grey-lighter rounded-xs', className)}>
			<div className="grid grid-cols-2 gap-4">
				{label && <FormLabel className='text-sm font-normal'>{label}</FormLabel>}
				<RadioGroup
					value={field.value}
					onValueChange={field.onChange}
					className="flex items-center gap-4"
					disabled={field.disabled}
				>
					<FormControl>
						<div className="flex items-center space-x-4">
							{options.map((option, index) => (
								<div className="flex items-center space-x-2" key={index}>
									<RadioGroupItem value={option.value} id={option.value} className="cursor-pointer" />
									<Label htmlFor={option.value} className='text-sm'>{option.label}</Label>
								</div>
							))}
						</div>
					</FormControl>
				</RadioGroup>
			</div>
			{description && <FormDescription className="text-start text-xs">{description}</FormDescription>}
		</FormItem>
	)
}

export { RadioGroup, RadioGroupItem, RadioGroupField }
