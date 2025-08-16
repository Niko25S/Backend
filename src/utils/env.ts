import z from 'zod'
import dotenv from 'dotenv'
import { AppError } from './errors'

dotenv.config()

const envSchema = z.object({

    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

    PORT: z.string().transform(Number),

    DATABASE_URL: z.string().url(),
    REDIS_URL: z.string().url(),

    JWT_ACCESS_SECRET: z.string(),
    JWT_REFRESH_SECRET: z.string(),

})

type ProcessEnv = z.infer<typeof envSchema>

const safeParse = envSchema.safeParse(process.env)

if (!safeParse.success) {
    throw new AppError('Server env error', 500, 'Safe Parse of the Env didn\'t succeded', true)
}

export const ENV: ProcessEnv = safeParse.data
