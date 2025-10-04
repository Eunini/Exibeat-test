export const moveCursorToEnd = (target: HTMLInputElement | HTMLTextAreaElement) => {
	const length = target.value.length
	requestAnimationFrame(() => {
		target.setSelectionRange(length, length)
	})
}