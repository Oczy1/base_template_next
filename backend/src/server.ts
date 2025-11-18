// import { config as env } from 'dotenv'
import dotenv from 'dotenv'
import app from './index'
import * as  http from 'http'

dotenv.config()

const PORT = process.env.PORT || 4000
const server = http.createServer(app)


server.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`)
})
