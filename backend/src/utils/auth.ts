import { Request } from 'express'
import jwt from 'jsonwebtoken'
import { prisma } from '@/prisma/config'
import { AuthPayload } from '@/types/auth'



const JWT_SECRET = process.env.JWT_SECRET!
export function extractToken(req: Request): string | undefined {

    const userToken = req.cookies?.['token']
    if (userToken) return userToken

    const fromBody = (req as any).body?.token;

    if (fromBody) return fromBody;
    const auth = req.headers.authorization || ''
    const m = auth.match(/^Bearer\s+(.+)$/i)
    return m?.[1]
}


export async function verifyAndLoadUser(token: string) {
    const payload = jwt.verify(token, JWT_SECRET) as AuthPayload

    const user = await prisma.user.findUnique({
        where: { id: payload.id },
        select: { id: true, email: true, role: true },
    })
    if (!user) throw new Error('User not found')

    return { payload, user }
}
