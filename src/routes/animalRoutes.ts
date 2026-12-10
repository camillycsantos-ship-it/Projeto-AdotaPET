import { Router } from "express";
import type { Request } from "express";
import AnimalController from "../controllers/animalControler.js";
import type { IAnimalRepository } from "../repositories/IAnimalRepository.js";
import { PostgresAnimalRepository } from "../repositories/PostgresAnimalRepository.js";
import { MongoAnimalRepository } from "../repositories/MongoAnimalRepository.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validarDados } from "../middlewares/dataValidator.js";
import { exigirAdmin } from "../middlewares/exigirAdmin.js";
import { criarAnimalValidator, atualizarAnimalValidator } from "../validators/animalValidator.js";


const router = Router();
const animalRepository:IAnimalRepository =
    process.env.DB_TYPE === "postgres"
    ? new PostgresAnimalRepository()
    : new MongoAnimalRepository;
const animalController = new AnimalController(animalRepository);



router.get("/api/animais", (req, res) =>
        animalController.buscaPorFiltro(req, res));

router.get("/api/animais/busca", (req, res) =>
        animalController.buscaPorFiltro(req, res));

router.get("/api/animais/:id", (req: Request<{ id: string }>, res) => 
        animalController.buscarPorId(req, res));

router.post("/api/animais", authMiddleware, exigirAdmin, validarDados(criarAnimalValidator), (req, res) => 
        animalController.cadastrar(req, res));

router.put("/api/animais/:id",authMiddleware, exigirAdmin, validarDados(atualizarAnimalValidator), (req: Request<{ id: string }>, res) => 
        animalController.atualizar(req, res));

router.patch("/api/animais/:id",authMiddleware, exigirAdmin, validarDados(atualizarAnimalValidator), (req: Request<{ id: string }>, res) => 
        animalController.atualizarParcialmente(req, res));

router.delete("/api/animais/:id",authMiddleware, exigirAdmin, (req: Request<{ id: string }>, res) =>
        animalController.deletar(req, res));

export default router;
