import config from '../modules/common/configuration'
import { createClient } from 'redis'

const redis = await createClient({
  url: config.redis.REDIS_HOST,
  username: config.redis.REDIS_USERNAME,
  password: config.redis.REDIS_PASSWORD,
  socket: {
    host: process.env.REDIS_HOST,
    port: parseInt(process.env.REDIS_DB_PORT || '6379', 10),
  },
})
  .on('error', err => console.log('Redis Client Error', err))
  .connect()

export default redis
