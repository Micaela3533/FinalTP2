import express from "express";

export default function corredoresRouter(controller) {
    const router = express.Router();

router.post("/", (req, res) => controller.crearOActualizar(req, res));
router.get("/", (req, res) => controller.listar(req, res));
    
return router;
}