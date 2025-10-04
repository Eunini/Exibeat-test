import { NextRequest, NextResponse } from 'next/server'

import { Middleware } from './chain'

const allowedOrigins =
	process.env.NODE_ENV === 'production'
		? [
				'https://exibeat.co',
				'https://www.exibeat.co',
				'https://staging-application-rufpr.ondigitalocean.app',
			]
		: ['http://localhost:3000']

const CORS_HEADERS = {
	'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
	'Access-Control-Allow-Headers':
		'Content-Type, Authorization, X-Requested-With, Accept, Origin, Cache-Control, Pragma',
	'Access-Control-Max-Age': '86400',
}

export const withCors: (middleware: Middleware) => Middleware = (next: Middleware) => {
	return async (request: NextRequest, event, response: NextResponse) => {
		if (!request.nextUrl.pathname.startsWith('/api/')) {
			return next(request, event, response)
		}

		const origin = request.headers.get('origin') ?? ''
		const isAllowedOrigin = allowedOrigins.includes(origin)

		const headers = {
			...CORS_HEADERS,
			'Access-Control-Allow-Origin': isAllowedOrigin ? origin : allowedOrigins[0],
		}

		if (request.method === 'OPTIONS') {
			return new NextResponse(null, { status: 200, headers })
		}

		const res = await next(request, event, response)

		if (res) {
			Object.entries(headers).forEach(([key, value]) => {
				res.headers.set(key, value)
			})
		}

		return res
	}
}
