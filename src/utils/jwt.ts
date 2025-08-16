import { RequestJwtPayload } from '../schema/jwt.schema'
import { ENV } from './env'
import jwt, { JsonWebTokenError, type JwtPayload} from 'jsonwebtoken'
import { AppError, errorHandler } from './errors'

class JWTService {
    private readonly access_key = ENV.JWT_ACCESS_SECRET
    private readonly refresh_key = ENV.JWT_REFRESH_SECRET
    private readonly accessTokenExpiry: string
    private readonly refreshTokenExpiry: string

    constructor(accessTokenExpiry: string, refreshTokenExpiry: string) {
        this.accessTokenExpiry = '15m'
        this.refreshTokenExpiry = '8h'
    }


    public createAccessToken(payload: RequestJwtPayload): string {
        return jwt.sign({userId: payload.user.id}, this.access_key, {expiresIn: this.accessTokenExpiry})
    }

    public verifyAccessToken(accessToken: string): JwtPayload | null {
        try {

            return jwt.verify(accessToken, this.access_key) as JwtPayload

        } catch (err: unknown) {

            if (err instanceof JsonWebTokenError) {
                throw new AppError('Json Web Token Error', 401, "A JWT error occured when trying to verify accessToken", true)
            }

            return null
        }
    }


    public createRefreshToken(payload: RequestJwtPayload): string {
        return jwt.sign({userId: payload.user.id, jti: payload.jti}, this.refresh_key, {expiresIn: this.refreshTokenExpiry})
    }

    public verifyRefreshToken(refreshToken: string): JwtPayload | null {
        try {

            return jwt.verify(refreshToken, this.refresh_key) as JwtPayload

        } catch (err: unknown) {

            switch (true) {
                case err instanceof JsonWebTokenError:
                    throw new AppError('Json Web Token Error', 401, 'A JWT error occured when trying to verify refreshToken', true)

                case err instanceof jwt.TokenExpiredError:
                    throw new AppError('JWT Token Expired', 401, 'JWT expiration error occured, refreshToken has expired', true)

                default:
                    return null
            }
        }
    }

    private createTokens(payload: RequestJwtPayload): Record<string, string> {
        return {
            accessToken: this.createAccessToken(payload),
            refreshToken: this.createRefreshToken(payload)
        }
    }
}
