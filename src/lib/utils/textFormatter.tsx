import React from 'react'

export function formatText(text: string): React.ReactNode {
	if (!text) return text

	const parts = text.split(/(\*\*[^*]+\*\*)/g)

	return parts.map((part, index) => {
		if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
			const boldText = part.slice(2, -2)
			return (
				<span key={index} className="font-semibold">
					{boldText}
				</span>
			)
		}

		return part
	})
}
export function makeBold(text: string): string {
	return `**${text}**`
}
