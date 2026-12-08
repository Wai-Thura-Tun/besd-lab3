import express, { type Express, type Request, type Response } from "express";

const app: Express = express()
const PORT = process.env.PORT || 3000

app.get('/api/v1/health', (req: Request, res: Response) => {
    res.send("Server is ready to accept requests.")
})

app.listen(PORT, () => {
    console.log("server run on http://localhost:" + PORT)
})