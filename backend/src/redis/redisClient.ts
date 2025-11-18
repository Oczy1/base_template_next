import Redis from 'ioredis'

const redisOptions = {
    // host: '127.0.0.1',
    host: process.env.HOST_URL,
    port: 6379,
    password: process.env.PASSWORD_REDIS,
}
class RedisClient {
    private client: Redis;

    constructor() {
        this.client = new Redis(redisOptions)

        this.client.on('error', (err) => {
            console.log('Redis Errorpes', err)
        })
    }
    /** EXISTS key -> boolean */
    async exists(key: string): Promise<boolean> {
        const n = await this.client.exists(key);
        return n === 1;
    }
    /** EXISTS k1 k2 ... -> число существующих ключей */
    async existsCount(...keys: string[]): Promise<number> {
        return this.client.exists(...keys);
    }
    async scan(pattern: string, count = 100): Promise<[string, string[]]> {
        // вернём одну страницу и курсор наружу
        const [cursor, keys] = await (this.client as any).scan('0', 'MATCH', pattern, 'COUNT', count);
        return [cursor, keys];
    }
    async unlinkMany(keys: string[]) {
        if (keys && keys.length) {
            await (this.client as any).unlink(...keys);
        }
    }
    // (опц.) если хочешь полноценно пройти все страницы:
    async scanAll(pattern: string, count = 100): Promise<string[]> {
        let cursor = '0';
        const acc: string[] = [];
        do {
            const res: any = await (this.client as any).scan(cursor, 'MATCH', pattern, 'COUNT', count);
            cursor = res[0];
            acc.push(...res[1]);
        } while (cursor !== '0');
        return acc;
    }
    /** SET key val NX [EX seconds] -> true если установлено, иначе false */
    // async setnx(key: string, value: string, expireInSeconds?: number): Promise<boolean> {
    //     if (expireInSeconds) {
    //         const res = await this.client.set(key, value, 'NX', 'EX', expireInSeconds);
    //         return res === 'OK';
    //     }
    //     const res = await this.client.set(key, value, 'NX');
    //     return res === 'OK';
    // }

    // /** Простейший lock: set nx px */
    // async acquireLock(key: string, ttlMs: number): Promise<boolean> {
    //     const res = await this.client.set(key, '1', 'NX', 'PX', ttlMs);
    //     return res === 'OK';
    // }
    async releaseLock(key: string): Promise<void> {
        await this.client.del(key);
    }
    async srem(key: string, member: string) {
        return this.client.srem(key, member)
    }
    async ttl(key: string) {
        return this.client.ttl(key)
    }
    async hset(key: string, field: string, value: string) {
        return this.client.hset(key, field, value)
    }
    async hgetall(key: string): Promise<Record<string, string>> {
        return this.client.hgetall(key)
    }
    async hdel(key: string, field: string) {
        return this.client.hdel(key, field)
    }
    async sadd(key: string, value: string) {
        return this.client.sadd(key, value)
    }
    async sismember(key: string, value: string): Promise<boolean> {
        const res = await this.client.sismember(key, value)
        return res === 1
    }
    async smembers(key: string): Promise<string[]> {
        return this.client.smembers(key)
    }
    async expire(key: string, seconds: number) {
        return this.client.expire(key, seconds)
    }
    async setEx(key: string, seconds: number, value: string) {
        console.debug(`[REDIS]---[SETEX] Key: {${key}} | Value: {${value}} | Expire: {${seconds}s}`)
        // вариант через SET с опциями (универсальный)
        await this.client.set(key, value, 'EX', seconds)
        // или нативная команда ioredis:
        // await (this.client as any).setex(key, seconds, value)
    }
    async hsetObj(key: string, obj: Record<string, string>) {
        if (!obj || Object.keys(obj).length === 0) return;
        await this.client.hset(key, obj);
    }
    async set(key: string, value: string, expireInSeconds?: number) {
        if (expireInSeconds) {
            console.debug(`[REDIS]---[SET] Key: {${key}} | Value: {${value}} | Expire: {${expireInSeconds}s}`)
            const res = await this.client.set(key, value, "EX", expireInSeconds)
        }
        else {
            await this.client.set(key, value);
        }
    }
    async get(key: string): Promise<string | null> {
        const result = await this.client.get(key)
        console.debug(`[REDIS]---[GET] Key: {${key}} | Value: {${result}}`)
        return result
    }

    async delete(key: string) {
        console.debug(`[REDIS]---[DELETE] Key: {${key}}`)
        await this.client.del(key);
    }

    async close() {
        await this.client.quit();
    }
}

export const redisClient = new RedisClient();
