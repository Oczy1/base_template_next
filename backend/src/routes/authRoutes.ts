import { Router } from "express"
import * as ctrl from '../controllers/authController'

export const authRouter = Router()

authRouter.post('/', ctrl.auth)
authRouter.post('/verify', ctrl.authCodeVerify)
authRouter.post('/token', ctrl.authTokenVerify)
authRouter.post('/validate', ctrl.validateToken)
authRouter.post('/logout', ctrl.logout)