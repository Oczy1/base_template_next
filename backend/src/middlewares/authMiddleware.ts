import { extractToken, verifyAndLoadUser } from "@/utils/auth"
import { Request, Response, NextFunction, RequestHandler } from "express"


export const withAuth: RequestHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = extractToken(req)

        if (!token) {
            res.status(401).json({ ok: false, error: 'No token' })
            return
        }
        const { user } = await verifyAndLoadUser(token)

        req.ctx = {
            userId: user.id,
            email: user.email,
            token
        }
        next()
    } catch (e: any) {
        const err = String(e?.message || e)
        if (err.includes('Device not allowed')) {
            res.status(403).json({ ok: false, error: 'Device not allowed' })
            return
        }
        res.status(401).json({ ok: false, error: 'Invalid token' })
        return
    }
}