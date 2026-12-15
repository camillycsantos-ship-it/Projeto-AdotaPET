import { Router } from "express";
import UsuarioController from "../controllers/usuarioControler.js";
import { exigirAdminOuProprio } from "../middlewares/exigirAdmin.js";
import { PostgresUserRepository } from "../repositories/PostgresUserRepository.js";
import type { IUserRepository } from "../repositories/IUsuarioRepository.js";
import { MongoUserRepository } from "../repositories/MongoUserRepository.js";

const authRouters = Router();
const userRepository: IUserRepository =
    process.env.DB_TYPE?.toLowerCase() === "postgre"
    ? new PostgresUserRepository()
    : new MongoUserRepository();
const usuarioController = new UsuarioController(userRepository);

authRouters.get("/api/sessao", UsuarioController.sessao);
authRouters.get("/api/minha-conta", UsuarioController.listarConta);
authRouters.get("/api/usuarios/:id", UsuarioController.buscarConta);
authRouters.post("/api/cadastro", usuarioController.register);
authRouters.post("/login", usuarioController.login);
authRouters.post("/logout", UsuarioController.logout);
authRouters.post("/api/adocoes", UsuarioController.adocaoUsuario);
authRouters.put("/api/minha-conta", UsuarioController.atualizarPerfil);
authRouters.patch("/api/usuarios/:id/email", exigirAdminOuProprio, UsuarioController.atualizarEmail);
authRouters.delete("/api/minha-conta/:id", exigirAdminOuProprio, UsuarioController.deletarUsuario);

export default authRouters;