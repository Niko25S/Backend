import { JwtPayload } from 'jsonwebtoken'

export interface UserPayload {
    id: string
    email: string
    role: string
}

export interface RequestJwtPayload extends JwtPayload {
    user: UserPayload
    exp: number
}
