'use client'

import * as React from 'react'
import {
	Controller,
	ControllerFieldState,
	type ControllerProps,
	ControllerRenderProps,
	type FieldPath,
	type FieldValues,
	FormProvider,
	UseFormStateReturn,
	useFormContext,
	useFormState,
} from 'react-hook-form'

import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import * as LabelPrimitive from '@radix-ui/react-label'
import { Slot } from '@radix-ui/react-slot'

const Form = FormProvider

type FormFieldContextValue<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
	name: TName
}

const FormFieldContext = React.createContext<FormFieldContextValue>({} as FormFieldContextValue)

const FormFieldWrapper = <
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
	...props
}: ControllerProps<TFieldValues, TName>) => {
	return (
		<FormFieldContext.Provider value={{ name: props.name }}>
			<Controller {...props} />
		</FormFieldContext.Provider>
	)
}

export interface RenderFormFieldOptions {
	field: ControllerRenderProps<FieldValues, string>
	fieldState: ControllerFieldState
	formState: UseFormStateReturn<FieldValues>
}

interface FormFieldProps extends Omit<ControllerProps, 'render'> {
	label?: React.ReactNode
	description?: React.ReactNode
	className?: string
	render(options: RenderFormFieldOptions): React.ReactNode
	required?: boolean
	noMessages?: boolean
}

const FormField: React.FC<FormFieldProps> = ({
	label,
	description,
	className,
	render,
	required = false,
	noMessages = false,
	...props
}) => {
	
	const renderItem = React.useCallback(
		(options: RenderFormFieldOptions) => {
			return (
				<FormItem className={cn({ [`${className}`]: className })}>
					{label && <FormLabel required={required}>{label}</FormLabel>}
					<FormControl>{render(options)}</FormControl>
					{description && (
						<FormDescription className="text-start">{description}</FormDescription>
					)}
					{!noMessages && <FormMessage />}
				</FormItem>
			)
		},
		[className, label, required, render, description, noMessages]
	)

	return <FormFieldWrapper {...props} render={renderItem} />
}

const useFormField = () => {
	const fieldContext = React.useContext(FormFieldContext)
	const itemContext = React.useContext(FormItemContext)
	const { getFieldState } = useFormContext()
	const formState = useFormState({ name: fieldContext.name })
	const fieldState = getFieldState(fieldContext.name, formState)

	if (!fieldContext) {
		throw new Error('useFormField should be used within <FormField>')
	}

	const { id } = itemContext

	return {
		id,
		name: fieldContext.name,
		formItemId: `${id}-form-item`,
		formDescriptionId: `${id}-form-item-description`,
		formMessageId: `${id}-form-item-message`,
		...fieldState,
	}
}

type FormItemContextValue = {
	id: string
}

const FormItemContext = React.createContext<FormItemContextValue>({} as FormItemContextValue)

function FormItem({ className, ...props }: React.ComponentProps<'div'>) {
	const id = React.useId()

	return (
		<FormItemContext.Provider value={{ id }}>
			<div data-slot="form-item" className={cn('grid', className)} {...props} />
		</FormItemContext.Provider>
	)
}

function FormLabel({
	children,
	className,
	required = false,
	...props
}: React.ComponentProps<typeof LabelPrimitive.Root> & { required?: boolean }) {
	const { error, formItemId } = useFormField()

	return (
		<Label
			data-slot="form-label"
			className={cn({ 'text-destructive': error }, className)}
			htmlFor={formItemId}
			{...props}
		>
			{children}
			{required && <div className="text-destructive">*</div>}
		</Label>
	)
}

function FormControl({ ...props }: React.ComponentProps<typeof Slot>) {
	const { error, formItemId, formDescriptionId, formMessageId } = useFormField()

	return (
		<Slot
			data-slot="form-control"
			id={formItemId}
			aria-describedby={!error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`}
			aria-invalid={!!error}
			className={cn({ 'border border-destructive': error })}
			{...props}
		/>
	)
}

function FormDescription({ className, ...props }: React.ComponentProps<'p'>) {
	const { error, formDescriptionId } = useFormField()

	if(error) return

	return (
		<p
			data-slot="form-description"
			id={formDescriptionId}
			className={cn(
				'text-dark-grey text-[8px] font-normal leading-[12px]',
				{ 'text-destructive': error },
				className
			)}
			{...props}
		/>
	)
}

function FormMessage({ className, ...props }: React.ComponentProps<'p'>) {
	const { error, formMessageId } = useFormField()
	const body = error ? String(error?.message ?? '') : props.children

	if (!body) {
		return null
	}

	return (
		<p
			data-slot="form-message"
			id={formMessageId}
			className={cn('text-destructive text-start text-[8px] font-normal leading-[12px]', className)}
			{...props}
		>
			{body}
		</p>
	)
}

export {
	useFormField,
	Form,
	FormItem,
	FormLabel,
	FormControl,
	FormDescription,
	FormMessage,
	FormField,
}
