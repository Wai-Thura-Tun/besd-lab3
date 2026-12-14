import express, { NextFunction, Router, type Express, type Request, type Response } from "express";
import path from "node:path";
import { requestLogger } from "./middleware/logger.middleware";
import itemsRouter from "./routes/items.routes";
import { globalErrorHandler } from "./middleware/error.middleware";
import systemRouter from "./routes/system.routes";
import { AppError } from "./types/item.types";

const app: Express = express()
const PORT = process.env.PORT || 3000
const publicDir = path.join(process.cwd(), 'public')

app.use(express.json())
app.use(express.static(publicDir))
app.use('/static', express.static(publicDir))

// Apply Middlewares
app.use(requestLogger)

// Register Routes
const v1Router = Router()
v1Router.use("/system", systemRouter)
v1Router.use("/items", itemsRouter)
app.use("/api/v1", v1Router)

app.use((req: Request, res: Response, next: NextFunction) => {
    next(new AppError(`Route ${req.originalUrl} not found`, 404))
})

app.use(globalErrorHandler)


app.listen(PORT, () => {
    console.log("server run on http://localhost:" + PORT)
})