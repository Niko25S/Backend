export class AppError extends Error {
    public readonly name: string
    public readonly httpCode: unknown
    public readonly isOperational: boolean

    constructor(name: string, httpCode: number, description: string, isOperational: boolean) {
        super(description)

        Object.setPrototypeOf(this, new.target.prototype)

        this.name = name
        this.httpCode = httpCode
        this.isOperational = isOperational

        Error.captureStackTrace(this)
    }
}

class ErrorHandling {

    public isTrustedError(error: Error): boolean {
        if (error instanceof AppError) {
            return error.isOperational
        }
        return false
    }

    public middlewareError() {
        
    }

}

export const errorHandler = new ErrorHandling()
