import { Router } from "express";
import UsuarioController from "../controllers/usuarioControler.js";
import { exigirAdminOuProprio } from "../middlewares/exigirAdmin.js";
import { PostgresUserRepository } from "../repositories/PostgresUserRepository.js";

const authRouters = Router();
const userRepository = new PostgresUserRepository();
const usuarioController = new UsuarioController(userRepository);

authRouters.get("/api/sessao", UsuarioController.sessao);
authRouters.get("/api/minha-conta", UsuarioController.listarConta);
authRouters.get("/api/usuarios/:id", UsuarioController.buscarConta);
authRouters.post("/api/cadastro", UsuarioController.cadastro);
authRouters.post("/api/login", UsuarioController.login);
authRouters.post("/api/logout", UsuarioController.logout);
authRouters.post("/api/adocoes", UsuarioController.adocaoUsuario);
authRouters.put("/api/minha-conta", UsuarioController.atualizarPerfil);
authRouters.patch("/api/usuarios/:id/email", exigirAdminOuProprio, UsuarioController.atualizarEmail);
authRouters.delete("/api/minha-conta/:id", exigirAdminOuProprio, UsuarioController.deletarUsuario);

export default authRouters;