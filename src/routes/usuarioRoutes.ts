import { Router } from "express";
import UsuarioController from "../controllers/usuarioControler.js";
import { exigirAdminOuProprio } from "../middlewares/exigirAdmin.js";
import { PostgresUserRepository } from "../repositories/PostgresUserRepository.js";
import type { IUserRepository } from "../repositories/IUsuarioRepository.js";
import { MongoUserRepository } from "../repositories/MongoUserRepository.js";
import {criarUsuarioValidator,atualizarPerfilValidator,atualizarEmailValidator,} from "../validators/usuarioValidador.js";
import { validarDados } from "../middlewares/dataValidator.js";

const authRouters = Router();
const userRepository: IUserRepository =
    process.env.DB_TYPE?.toLowerCase() === "postgre"
    ? new PostgresUserRepository()
    : new MongoUserRepository();
const usuarioController = new UsuarioController(userRepository);

authRouters.get("/api/sessao", UsuarioController.sessao);
authRouters.get("/api/minha-conta", UsuarioController.listarConta);
authRouters.get("/api/usuarios/:id", UsuarioController.buscarConta);
authRouters.post("/api/cadastro", validarDados(criarUsuarioValidator) ,usuarioController.register);
authRouters.post("/login", usuarioController.login);
authRouters.post("/logout", UsuarioController.logout);
authRouters.post("/api/adocoes", UsuarioController.adocaoUsuario);
authRouters.put("/api/minha-conta", validarDados(atualizarPerfilValidator), UsuarioController.atualizarPerfil);
authRouters.put("/api/minha-conta/senha", UsuarioController.alterarSenha);
authRouters.post("/api/recuperar-senha", UsuarioController.solicitarRecuperacaoSenha);
authRouters.post("/api/redefinir-senha", UsuarioController.redefinirSenha);
authRouters.get("/api/usuarios/:id", exigirAdminOuProprio, UsuarioController.buscarConta);
authRouters.delete("/api/minha-conta/:id", exigirAdminOuProprio, UsuarioController.deletarUsuario);

export default authRouters;