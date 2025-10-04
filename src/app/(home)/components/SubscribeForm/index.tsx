'use client'

import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { Button, ButtonProps } from '@/components/ui/button'
import { Form, FormField } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Combobox } from '@/components/ui/multi-select'
import { cn } from '@/lib/utils'
import { MailSubscriberRole } from '@/models/mail'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { z } from 'zod'
import CustomLoader from '@/components/CustomLoader'

const ROLE_OPTIONS = [
	{
		label: 'Producer',
		value: MailSubscriberRole.Producer,
	},
	{
		label: 'DJ',
		value: MailSubscriberRole.DJ,
	},
	{
		label: 'Label',
		value: MailSubscriberRole.Label,
	},
	{
		label: 'Music enthusiast',
		value: MailSubscriberRole.MusicEnthusiast,
	},
]

const SubscribeSchema = z.object({
	email: z.string().trim().toLowerCase().email().trim().min(1, 'Email is required'),
	roles: z.array(z.string().trim().min(1, 'Role is required')).min(1, 'Role is required'),
})

const SubscribeForm = ({
	className,
	submitButtonVariant,
}: {
	className?: string
	submitButtonVariant?: ButtonProps['variant']
}) => {
	const [loading, setLoading] = useState(false)
	const form = useForm<z.infer<typeof SubscribeSchema>>({
		resolver: zodResolver(SubscribeSchema),
		mode: 'onChange',
	})

	const handleSubmit = async (data: z.infer<typeof SubscribeSchema>) => {
		setLoading(true)
		try {
			console.log('data', data)
			// TODO: Implement this endpoint
		} catch (e: any) {
			toast.error('Cannot subscribe to newsletter')
			console.log('error', e)
		} finally {
			setLoading(false)
		}
	}

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(handleSubmit)}
				className={cn('space-y-3 flex flex-col max-w-[343px] mx-auto', className)}
			>
				<FormField
					name="email"
					label="Email"
					required
					className="[&>label]:text-white"
					render={({ field }) => <Input {...field} aria-required />}
				/>
				<FormField
					name="roles"
					label="Who are you?"
					required
					className="[&>label]:text-white"
					render={({ field }) => (
						<Combobox
							label={'Role'}
							className="bg-transparent text-white"
							placeholder=""
							field={field}
							options={ROLE_OPTIONS}
							aria-required
							creatable
						/>
					)}
				/>
				<Button type="submit" variant={submitButtonVariant} disabled={loading}>
					{loading ? <CustomLoader width={28} height={28} speed={1} /> : 'Join the waitlist'}
				</Button>
			</form>
		</Form>
	)
}

export default SubscribeForm
