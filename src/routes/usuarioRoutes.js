import { Router } from "express";
import { criarUsuario, logarUsuario, atualizarUsuario } from "../controllers/usuarioController.js";

const router = Router()

router.post("/", criarUsuario)

export default router;