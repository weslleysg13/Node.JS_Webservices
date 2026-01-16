import { Router } from "express";
import usuarioController from "../controllers/usuarioController.js";

const router = Router();

router.get("/", usuarioController.listar);
router.get("/tipo/:tipo", usuarioController.buscarPorTipo);
router.get("/email", usuarioController.buscarPorEmail);
router.get("/:id", usuarioController.buscarPorId);

export default router;