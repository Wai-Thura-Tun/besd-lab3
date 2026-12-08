import express, { type Express, type Request, type Response } from "express";
import path from "node:path";
import { requestLogger } from "./middleware/logger.middleware";

const app: Express = express()
const PORT = process.env.PORT || 3000
const publicDir = path.join(process.cwd(), 'public')

app.use(express.static(publicDir))
app.use('/static', express.static(publicDir))
app.use(requestLogger)

app.get('/api/v1/health', (req: Request, res: Response) => {
    res.send("Server is ready to accept requests.")
})

app.listen(PORT, () => {
    console.log("server run on http://localhost:" + PORT)
})