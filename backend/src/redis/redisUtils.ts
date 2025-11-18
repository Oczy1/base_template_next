import { redisClient } from '@/redis/redisClient'

export const authCodeCache = (email: string) => {
    const cacheKey = `authCode:${email}`
    return {
        get: async () => await redisClient.get(cacheKey),
        set: async (code: number) => await redisClient.set(cacheKey, code.toString(), 60 * 15),
        delete: async () => await redisClient.delete(cacheKey)
    }
}
