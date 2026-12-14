import { type Request, type Response, type NextFunction } from "express";
import { AppError } from "../types/item.types";

export const requireStudentHeader = (req: Request, res: Response, next: NextFunction) => {
    const studentId = req.header("x-student-id")
    if (!studentId || studentId.trim().length === 0) {
        return next(new AppError('Missing required header: x-student-id', 401))
    }
    next()
}

export const validateNewItem = (req: Request, res: Response, next: NextFunction) => {
    const {name, price} = req.body
    const errors:string[] = []
    if (typeof name !== 'string' || name.trim().length < 2) {
        errors.push('Field "name" must be a string with at least 2 characters')
    }

    if (typeof price !== 'number' || Number.isNaN(price) || price <= 0) {
        errors.push('Field "price" must be a numeric and greater than zero')
    }

    if (errors.length > 0) {
        return next(new AppError(errors.join('; '), 400))
    }

    next()
}