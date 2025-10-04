import { HttpException } from './HttpException'

export class BadRequestException extends HttpException {
	constructor(message = 'Bad Request', details?: string | object) {
		super(400, message, details)
	}
}

export class UnauthorizedException extends HttpException {
	constructor(message = 'Unauthorized', details?: string | object) {
		super(401, message, details)
	}
}

export class NotFoundException extends HttpException {
	constructor(message = 'Not Found', details?: string | object) {
		super(404, message, details)
	}
}

export class InternalServerErrorException extends HttpException {
	constructor(message = 'Internal Server Error', details?: string | object) {
		super(500, message, details)
	}
}

export class ForbiddenException extends HttpException {
	constructor(message = 'Forbidden', details?: string | object) {
		super(403, message, details)
	}
}
