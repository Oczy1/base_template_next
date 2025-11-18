import { SessionData } from "../UserSession"


export interface ApiResponse {
    status: boolean
    payload?: SessionData
}