import mongoose, { Mongoose } from 'mongoose'

import './models'

import config from '../modules/common/configuration'

declare global {
	var mongoose: {
		conn: Mongoose | null
		promise: Promise<Mongoose> | null
	}
}

let cached = global.mongoose

if (!cached) {
	cached = global.mongoose = { conn: null, promise: null }
}

async function dbConnect() {
	const { MONGO_URL, MONGO_DB_NAME } = config.database

	if (!MONGO_URL || !MONGO_DB_NAME) {
		throw new Error('Missing MongoDB credentials or URI')
	}

	if (cached.conn) {
		return cached.conn
	}

	if (!cached.promise) {
		const opts = {
			dbName: MONGO_DB_NAME,
			bufferCommands: false,
		}
		cached.promise = mongoose.connect(MONGO_URL, opts).then(mongoose => mongoose)
	}
	try {
		cached.conn = await cached.promise
	} catch (e) {
		cached.promise = null
		throw e
	}

	return cached.conn
}

export default dbConnect
