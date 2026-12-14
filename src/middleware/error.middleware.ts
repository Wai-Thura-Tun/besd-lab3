import { type Request, type Response, type NextFunction } from "express";
import { AppError } from "../types/item.types";

export const globalErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const isAppError = err instanceof AppError;
  const statusCode = isAppError ? err.statusCode : 500;
  const message = isAppError ? err.message : "Internal Server Error";

  res.status(statusCode).json({
    status: "error",
    statusCode: statusCode,
    message: message,
    path: req.path,
    timestamp: new Date().toISOString(),
  });
};
