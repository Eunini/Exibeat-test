export function pushToCustomHistory(path: string) {
	if (typeof window !== 'undefined') {
		const history = JSON.parse(sessionStorage.getItem('customHistory') || '[]')

		// Don't add the same path consecutively to avoid navigation loops
		if (history.length > 0 && history[history.length - 1] === path) {
			return
		}

		history.push(path)

		// Keep only last 10 entries to prevent memory bloat
		if (history.length > 10) {
			history.shift()
		}

		sessionStorage.setItem('customHistory', JSON.stringify(history))
	}
}

export function getPreviousPath(): string | null {
	if (typeof window !== 'undefined') {
		const history = JSON.parse(sessionStorage.getItem('customHistory') || '[]')
		return history.length >= 2 ? history[history.length - 2] : null
	}
	return null
}

export function getNavigableBackPath(currentPath: string): string | null {
	if (typeof window !== 'undefined') {
		const history = JSON.parse(sessionStorage.getItem('customHistory') || '[]')

		// Look for a previous path that's different from current and won't create a loop
		for (let i = history.length - 2; i >= 0; i--) {
			const path = history[i]

			// Skip if it's the same as current path
			if (path === currentPath) {
				continue
			}

			// Skip if it's a child/parent relationship that might cause loops
			if (isChildRoute(path, currentPath)) {
				continue
			}

			// Check if this path would create a navigation loop
			if (wouldCreateLoop(path, currentPath, history, i)) {
				continue
			}

			return path
		}
	}
	return null
}

// Helper to detect if one route is a child of another
function isChildRoute(parentPath: string, childPath: string): boolean {
	// Simple check: if childPath starts with parentPath + "/"
	return childPath.startsWith(parentPath + '/') || parentPath.startsWith(childPath + '/')
}

// Check if navigating to a path would create a potential loop
function wouldCreateLoop(
	targetPath: string,
	currentPath: string,
	history: string[],
	targetIndex: number
): boolean {
	// If we're going from submission back to messages, and messages was the previous path before submission,
	// this could create a loop. Let's check the pattern.

	// Look ahead in history to see if there's a pattern like: messages -> submission -> messages
	if (targetIndex >= 1) {
		const pathBeforeTarget = history[targetIndex - 1]

		// If we're going back to a path that came from the current type of page, it might loop
		if (isRelatedPage(targetPath, currentPath) && pathBeforeTarget === currentPath) {
			return true
		}
	}

	// Check for alternating pattern in recent history
	const recentHistory = history.slice(-4) // Last 4 entries
	if (recentHistory.length >= 3) {
		const hasAlternatingPattern = recentHistory.some((path, idx) => {
			if (idx < recentHistory.length - 2) {
				return path === targetPath && recentHistory[idx + 2] === currentPath
			}
			return false
		})

		if (hasAlternatingPattern) {
			return true
		}
	}

	return false
}

// Check if two pages are related (could cause navigation loops)
function isRelatedPage(path1: string, path2: string): boolean {
	const getPageType = (path: string) => {
		if (path.includes('/messages')) return 'messages'
		if (path.includes('/submission/')) return 'submission'
		if (path.includes('/playlists/')) return 'playlist'
		if (path.includes('/profile/')) return 'profile'
		return 'other'
	}

	const type1 = getPageType(path1)
	const type2 = getPageType(path2)

	// Messages and submissions are related and can create loops
	return (
		(type1 === 'messages' && type2 === 'submission') ||
		(type1 === 'submission' && type2 === 'messages')
	)
}

export function clearCustomHistory() {
	if (typeof window !== 'undefined') {
		sessionStorage.removeItem('customHistory')
	}
}
