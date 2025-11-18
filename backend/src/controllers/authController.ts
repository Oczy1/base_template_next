import { NextFunction, Request, RequestHandler, Response } from 'express';
import response from '../utils/response'
import * as authService from '../services/authService';
import { extractToken } from '@/utils/auth';
import jwt from 'jsonwebtoken'
import { redisClient } from '@/redis/redisClient';
import { AuthPayload } from '@/types/auth';
import { prisma } from '@/prisma/config';

const JWT_SECRET = process.env.JWT_SECRET!

export const auth = async (req: Request, res: Response) => {
    const { email } = req.body
    if (!email) res.status(400).json(response('auth', 400, 'You must provide an email address', null))
    const result = await authService.sendCode(email)
    res.status(200).json(response('auth', 200, null, result));
}

export const authCodeVerify = async (req: Request, res: Response) => {
    const { code, email } = req.body
    console.log('BODY', req.body)
    if (!email) res.status(400).json(response('authCodeVerify', 400, 'You must provide an email address', null))
    if (!code) res.status(400).json(response('authCodeVerify', 400, 'You must provide an auth code', null))

    const result = await authService.authCodeVerify(email, Number(code))
    if (result.status === false) {
        res.status(403).json(response('authCodeVerify', 400, 'Invalid confirmation code', null))
    } else {
        res.cookie('token', result.token, {
            httpOnly: true,
            sameSite: 'lax',
            domain: process.env.NODE_ENV === 'production' ? '.vetprotocols.ru' : undefined,
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })
        res.status(200).json(response('authCodeVerify', 200, null, { status: true }))
    }

}
export const authTokenVerify = async (req: Request, res: Response) => {
    try {
        const token = extractToken(req)
        if (!token) {
            res.status(401).json({ error: 'No token' })
            return
        }
        const payload = await authService.authTokenVerify(token)
        res.status(200).json(payload)
        return
    } catch (err: any) {
        if (res.headersSent) return
        res.status(401).json({ error: err.message || 'Invalid token' })
        return
    }
}
export const validateToken = async (req: Request, res: Response) => {
    try {
        const token = extractToken(req)
        if (!token) {
            res.status(401).json({ ok: false, error: "No token provided" })
            return
        }
        const payload = jwt.verify(token, JWT_SECRET) as AuthPayload

        const user = await prisma.user.findUnique({
            where: { id: payload.id },
            select: {
                id: true,
                email: true
            },
        })
        if (!user) {
            res.status(404).json({ ok: false, error: "User not found" })
            return
        }
        res.json({
            status: true,
            payload: {
                user
            },
        })
        return
    } catch (e: any) {
        return res
            .status(401)
            .json({ ok: false, error: e.message || "Invalid token" })
    }
}
export const logout = async (req: Request, res: Response) => {
    try {
        // const token = extractToken(req)
        // if (token) {
        //     const payload = jwt.verify(token, JWT_SECRET) as { id: number }
        //     await redisClient.srem(`session:${payload.id}`)
        //     await redisClient.hdel(`sessionInfo:${payload.id}`)
        // }

        res.cookie('token', '', {
            httpOnly: true,
            sameSite: 'lax',
            domain: process.env.NODE_ENV === 'production' ? '.vetprotocols.ru' : undefined,
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 0,
        })
        res.json({ ok: true })
        return
    } catch (e) {
        res.status(400).json(response('logout', 400, 'Invalid token'))
        return
    }
}
