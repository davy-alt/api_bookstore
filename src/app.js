import express from "express"
import cors from "cors"

const app = express()

app.use(cors({
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    origin: "*",
    credentials: true
}))
app.use(express.json())

app.get("/", (req, res) => {
    res.status(200).json({mensagem: "Olá, Mundo!"})
})

export default app;