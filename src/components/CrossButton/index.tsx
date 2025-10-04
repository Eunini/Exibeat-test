'use client'

import { Button } from '@/components/ui/button'
import { XIcon } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function CrossButton() {
	const router = useRouter()

	return (
		<Button
			size="icon"
			variant="ghost"
			className="absolute top-1 right-1"
			onClick={() => router.back()}
		>
			<XIcon strokeWidth={1} />
		</Button>
	)
}
