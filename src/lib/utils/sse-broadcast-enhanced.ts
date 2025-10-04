// Enhanced SSE broadcast system for production environments
const connections = new Map<string, ReadableStreamDefaultController>()

// Add periodic cleanup for stale connections
const CONNECTION_TIMEOUT = 5 * 60 * 1000 // 5 minutes
const connectionTimestamps = new Map<string, number>()

// Function to add a connection
export function addConnection(userId: string, controller: ReadableStreamDefaultController) {
	connections.set(userId, controller)
	connectionTimestamps.set(userId, Date.now())
	console.log(`📡 SSE connection added for user ${userId}. Total connections: ${connections.size}`)
}

// Function to remove a connection
export function removeConnection(userId: string) {
	connections.delete(userId)
	connectionTimestamps.delete(userId)
	console.log(`📴 SSE connection removed for user ${userId}. Total connections: ${connections.size}`)
}

// Function to broadcast to specific user with fallback
export function broadcastToUser(userId: string, data: any) {
	const controller = connections.get(userId)

	if (controller) {
		try {
			controller.enqueue(`data: ${JSON.stringify(data)}\n\n`)
			console.log(`📤 Broadcasted to user ${userId}:`, data.type)
			connectionTimestamps.set(userId, Date.now())
			return true
		} catch (error) {
			console.error('Failed to broadcast to user:', userId, error)
			removeConnection(userId)
			return false
		}
	} else {
		console.warn(`⚠️ No SSE connection found for user ${userId}. Message type: ${data.type}`)
		return false
	}
}

// Function to broadcast to all connected users
export function broadcastToAll(data: any) {
	let successCount = 0
	const totalConnections = connections.size

	connections.forEach((controller, userId) => {
		if (broadcastToUser(userId, data)) {
			successCount++
		}
	})

	console.log(`📡 Broadcasted to ${successCount}/${totalConnections} connected users`)
	return successCount
}

// Get connection status for debugging
export function getConnectionStatus() {
	return {
		totalConnections: connections.size,
		connectedUsers: Array.from(connections.keys()),
		connectionTimestamps: Object.fromEntries(connectionTimestamps),
	}
}

// Cleanup stale connections periodically
export function cleanupStaleConnections() {
	const now = Date.now()
	const staleConnections: string[] = []

	connectionTimestamps.forEach((timestamp, userId) => {
		if (now - timestamp > CONNECTION_TIMEOUT) {
			staleConnections.push(userId)
		}
	})

	staleConnections.forEach(userId => {
		console.log(`🧹 Cleaning up stale connection for user ${userId}`)
		removeConnection(userId)
	})

	return staleConnections.length
}

// Start cleanup interval
if (typeof global !== 'undefined') {
	setInterval(cleanupStaleConnections, 60000) // Run every minute
}
