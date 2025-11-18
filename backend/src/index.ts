import express, { json, RequestHandler } from 'express'
import helmet from 'helmet'
import cors from 'cors'
import { configDotenv } from 'dotenv'
import cookieParser from 'cookie-parser'
import { prisma } from './prisma/config'
import { redisClient } from './redis/redisClient'
import { authRouter } from './routes/authRoutes'


configDotenv()

const health: RequestHandler = (_req, res) => {
    res.json({ ok: true, ts: Date.now() })
}
const app = express()


app.use(json())
app.use(helmet())
app.use(cors({ origin: true, credentials: true }))
app.use(express.json())
app.use(cookieParser())

app.locals.redis = redisClient
app.locals.prisma = prisma


app.use('/api/auth', authRouter)
app.get('/health', health)


prisma.$connect()

export default app