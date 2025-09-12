import { Router } from "express";
import { criarUsuario, logarUsuario, atualizarUsuario } from "../controllers/usuarioController.js";

const router = Router()

router.post("/", criarUsuario)
router.post("/login", logarUsuario)

export default router;