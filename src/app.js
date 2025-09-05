import express from "express"
import cors from "cors"
import { conn } from "./config/sequelize.js"

//Tabelas
import autorModel from "./models/autorModel.js"

//Rotas
import autorRoutes from "./routes/autorRoutes.js"

const app = express()

app.use(cors({
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    origin: "*",
    credentials: true
}))
app.use(express.json())
app.use("/api/autores", autorRoutes)

conn
    .sync()
    .then(() => console.log("Banco de dados conectado"))
    .catch((error) => console.log(error))

app.get("/", (req, res) => {
    res.status(200).json({mensagem: "Olá, Mundo!"})
})

export default app;