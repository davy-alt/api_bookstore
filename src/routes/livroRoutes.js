import { Router } from "express";
import { atualizarLivro, buscarLivro, cadastrarLivro, deletarLivro, listarTodosLivros, cadastrarCapaLivro, buscarImagemCapa, deletarImagemCapa } from "../controllers/livroController.js";

import { imageUpload } from "../middleware/imageUpload.js"

const router = Router()

router.post("/", cadastrarLivro)
router.get("/", listarTodosLivros)
router.get("/:id", buscarLivro)
router.put("/:id", atualizarLivro)
router.delete("/:id", deletarLivro)

//Rotas para capa
router.post("/:id/imagem", imageUpload.single("imagem"), cadastrarCapaLivro)
router.get("/upload/livros/:filename", buscarImagemCapa)
router.delete("/:id/imagem", deletarImagemCapa)

export default router