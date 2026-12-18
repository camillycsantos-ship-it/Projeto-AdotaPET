import { Router } from "express";
import AbrigoController from "../controllers/abrigoControler.js";
import type { IAbrigoRepository } from "../repositories/IAbrigoRepository.js";
import { MongoAbrigoRepository } from "../repositories/MongoAbrigoRepository.js";
import { PostgresAbrigoRepository } from "../repositories/PostgresAbrigoRepository.js";
import { exigirAdmin } from "../middlewares/exigirAdmin.js";
import { validarDados } from "../middlewares/dataValidator.js";
import { criarAbrigoValidator,atualizarAbrigoValidator} from "../validators/abrigoValidator.js";

const router = Router();
const dbType = (process.env.DB_TYPE || "mongo").toLowerCase();

let abrigoRepository: IAbrigoRepository;

if (dbType === "mongo") {
    abrigoRepository = new MongoAbrigoRepository();
} else if (dbType === "postgre") {
    abrigoRepository = new PostgresAbrigoRepository();
} else {
    throw new Error(`DB_TYPE inválido: ${dbType}`);
}

const abrigoController = new AbrigoController(abrigoRepository);

router.get("/api/abrigos", abrigoController.listar);

router.post("/api/abrigos",exigirAdmin,validarDados(criarAbrigoValidator),abrigoController.cadastrar);

router.put("/api/abrigos/:id",exigirAdmin,validarDados(atualizarAbrigoValidator),abrigoController.atualizar);

router.patch("/api/abrigos/:id",exigirAdmin,validarDados(atualizarAbrigoValidator),abrigoController.atualizarParcialmente);

router.delete("/api/abrigos/:id",exigirAdmin,abrigoController.deletar);

export default router;
