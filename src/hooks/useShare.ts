'use client'

import { useCallback } from 'react'

export interface ShareOptions {
	title?: string
	text?: string
	url: string
}

export const useShare = () => {
	const share = useCallback(async ({ title, text, url }: ShareOptions) => {
		if (typeof window === 'undefined') return

		if (navigator.share) {
			try {
				await navigator.share({ title, text, url })
			} catch (err) {
				if (err.name === 'AbortError') {
					return
				}
				console.error('Sharing failed:', err)
			}
		} else {
			try {
				await navigator.clipboard.writeText(url)
				alert('Link copied to clipboard!')
			} catch (err) {
				console.error('Clipboard write failed, opening URL', err)
				window.open(url, '_blank')
			}
		}
	}, [])

	return { share }
}
