import { Router } from "express";
import { atualizarLivro, buscarLivro, cadastrarLivro, listarTodosLivros } from "../controllers/livroController.js";

const router = Router()

router.post("/", cadastrarLivro)
router.get("/", listarTodosLivros)
router.get("/:id", buscarLivro)
router.put("/:id", atualizarLivro)

export default router