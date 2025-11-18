import { authCodeCache } from '@/redis/redisUtils'
import { sendConfirmationEmail } from '@/utils/mail'
import * as jwt from 'jsonwebtoken'
import { createNewUser, getUserByEmail } from './userService'
import { prisma } from '@/prisma/config'

const JWT_SECRET = process.env.JWT_SECRET!

export const generateToken = (payload: object): string => {
    const token = jwt.sign(payload, JWT_SECRET, {
        expiresIn: '12h',
    })
    return token
}
export const generateConfirmationCode = (): number => {
    return Math.floor(100000 + Math.random() * 900000)
}
export async function sendCode(email: string) {
    console.log({ email })
    if (!email) {
        throw new Error('Необходимо указать email для отправки кода')
    }
    const code = generateConfirmationCode()
    await authCodeCache(email).set(code)
    await sendConfirmationEmail(email, code);
    // Отладка
    // TODO
    // await fakeSend(email, code)
    // async function fakeSend(email: string, code: number) {
    //     console.log(`[FAKE EMAIL] Отправка кода ${code} на ${email}`)
    // }
    // ---------------------------------
    return {
        message: 'Код подтверждения был отправлен на ваш email и будет действителен 15 минут.',
        // code: code
    }
}

export async function authCodeVerify(email: string, code: number) {
    if (!email) {
        throw new Error('Для проверки необходимо указать email')
    }
    if (!code) {
        throw new Error('Для проверки необходимо указать код')
    }
    const codeCache = await authCodeCache(email).get()
    if (!codeCache || parseInt(codeCache) !== code) {
        return {
            status: false,
            user: null
        }
    }
    await authCodeCache(email).delete()
    let user = await getUserByEmail(email)
    if (user) console.log({ user })
    if (!user) {
        user = await createNewUser(email)
    }

    const token = generateToken({ id: user.id, email: user.email })
    return {
        status: true,
        token,
    }
}

export async function authTokenVerify(token: string): Promise<any> {
    if (!token) return { status: false, user: null };

    let payload
    try {
        payload = jwt.verify(token, JWT_SECRET) as { id: number, email?: string }
    } catch {
        return { status: false, user: null };
    }

    const user = await prisma.user.findUnique({ where: { id: payload.id } })
    if (!user) return { status: false, user: null }

    return {
        status: true,
        payload: {
            id: user.id,
            email: user.email
        }
    };
}
