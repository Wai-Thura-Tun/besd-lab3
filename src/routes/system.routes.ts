import { NextFunction, Router, type Request, type Response } from "express";
import { AppError } from "../types/item.types";

const systemRouter = Router()

systemRouter.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        status: "healthy",
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    })
})

systemRouter.get('/error-test', (req: Request, res: Response, next: NextFunction) => {
    next(new AppError('Demo server error', 500))
})

export default systemRouter;