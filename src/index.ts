import express, { type Express } from 'express'
import { ENV } from './utils/env'

const app: Express = express()



app.listen(ENV.PORT, async () => {
    console.info(`Server is running on port ${ENV.PORT}`)
})
