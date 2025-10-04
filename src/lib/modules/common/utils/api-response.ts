export class ApiResponse {
  static success<T>(data: T, status: number = 200): Response {
    return new Response(JSON.stringify({ data }), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  static error(message: string, status: number = 400): Response {
    return new Response(JSON.stringify({ error: message }), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  static custom<T>(payload: T, status: number = 200): Response {
    return new Response(JSON.stringify(payload), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
