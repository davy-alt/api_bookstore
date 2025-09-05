import { Router } from "express";
import { 
    atualizarAutor,
    cadastrarAutor,
    listarAutor,
    listarTodosAutores 
} from "../controllers/autorController.js";

const router = Router()

router.post("/", cadastrarAutor)
router.get("/", listarTodosAutores)
router.get("/:id", listarAutor)
router.post("/:id", atualizarAutor)

export default router