import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export const usePreviousPath = () => {
	const pathname = usePathname()

	useEffect(() => {
		if (typeof window !== 'undefined') {
			sessionStorage.setItem('previousPath', pathname)
		}
	}, [pathname])
}