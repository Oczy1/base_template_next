


export interface SessionData {
    id?: number
    email?: string
    iat: number
    exp: number
}

export type Session = SessionData | null

export interface SessionContextType {
    session: Session
    loading: boolean
    // reload: () => Promise<boolean>
    signOut: () => Promise<void>
}