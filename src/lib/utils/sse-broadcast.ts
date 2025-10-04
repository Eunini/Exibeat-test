// Store active connections
const connections = new Map<string, ReadableStreamDefaultController>()

// Function to add a connection
export function addConnection(userId: string, controller: ReadableStreamDefaultController) {
	connections.set(userId, controller)
}

// Function to remove a connection
export function removeConnection(userId: string) {
	connections.delete(userId)
}

// Function to broadcast to specific user
export function broadcastToUser(userId: string, data: any) {
	const controller = connections.get(userId)
	if (controller) {
		try {
			controller.enqueue(`data: ${JSON.stringify(data)}\n\n`)
		} catch (error) {
			console.error('Failed to broadcast to user:', userId, error)
			connections.delete(userId)
		}
	}
}

// Function to broadcast to all connected users
export function broadcastToAll(data: any) {
	connections.forEach((controller, userId) => {
		try {
			controller.enqueue(`data: ${JSON.stringify(data)}\n\n`)
		} catch (error) {
			console.error('Failed to broadcast to user:', userId, error)
			connections.delete(userId)
		}
	})
}
