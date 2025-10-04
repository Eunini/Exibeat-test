'use client'

import { PropsWithChildren, useEffect } from 'react'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'

const ErrorBoundary = ({ children }: PropsWithChildren) => {
	const router = useRouter()
	const searchParams = useSearchParams()
	const error = searchParams.get('error')
	const path = usePathname()

	useEffect(() => {
		if (error) {
			const timeoutId = setTimeout(() => {
				toast.error(decodeURIComponent(error))
			}, 100)
			const params = new URLSearchParams(searchParams)
			params.delete('error')
			router.push(path + params ? `?${params}` : '')
			return () => clearTimeout(timeoutId)
		}
	}, [error, path, router, searchParams])

	return <>{children}</>
}

export default ErrorBoundary
