import { type NextFunction, type Request, type Response } from "express"
export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
    const startTime = Date.now()
    const timestamp = new Date().toISOString()
    res.on('finish', () => {
        const durationMs = Date.now() - startTime
        console.log(timestamp + " " + req.method + " " + req.originalUrl + ' -> ' + res.statusCode + '(' + durationMs + 'ms)')
    })
    next()
}