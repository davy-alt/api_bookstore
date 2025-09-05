import express from "express"
import cors from "cors"
import { conn } from "./config/sequelize.js"

const app = express()

app.use(cors({
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    origin: "*",
    credentials: true
}))
app.use(express.json())

conn
    .sync()
    .then(() => console.log("Banco de dados conectado"))
    .catch((error) => console.log(error))

app.get("/", (req, res) => {
    res.status(200).json({mensagem: "Olá, Mundo!"})
})

export default app;