import { Router } from "express";
import UsuarioController from "../controllers/usuarioControler.js";
import { exigirAdminOuProprio } from "../middlewares/exigirAdmin.js";
import { validarDados } from "../middlewares/dataValidator.js";
import { PostgresUserRepository } from "../repositories/PostgresUserRepository.js";
import { MongoUserRepository } from "../repositories/MongoUserRepository.js";
import { PostgresAdocaoRepository } from "../repositories/PostgresAdocaoRepository.js";
import { MongoAdocaoRepository } from "../repositories/MongoAdocaoRepository.js";
import type { IUserRepository } from "../repositories/IUsuarioRepository.js";
import type { IAdocaoRepository } from "../repositories/IAdocaoRepository.js";
import {criarUsuarioValidator,atualizarPerfilValidator} from "../validators/usuarioValidador.js";

const authRouters = Router();
const dbType = (process.env.DB_TYPE || "mongo").toLowerCase();

let userRepository: IUserRepository;
let adocaoRepository: IAdocaoRepository;

if (dbType === "postgre") {

    userRepository = new PostgresUserRepository();
    adocaoRepository = new PostgresAdocaoRepository();

} else if (dbType === "mongo") {

    userRepository = new MongoUserRepository();
    adocaoRepository = new MongoAdocaoRepository();

} else {

    throw new Error(`DB_TYPE inválido: ${dbType}`);

}

const usuarioController = new UsuarioController(
    userRepository,adocaoRepository
);

authRouters.get("/api/sessao",usuarioController.sessao);

authRouters.get("/api/minha-conta",usuarioController.listarConta);

authRouters.post("/api/cadastro",validarDados(criarUsuarioValidator),usuarioController.register);

authRouters.post("/login",usuarioController.login);

authRouters.post("/logout",usuarioController.logout);

authRouters.get("/api/usuarios/:id",exigirAdminOuProprio,usuarioController.buscarConta);

authRouters.delete("/api/minha-conta/:id",exigirAdminOuProprio,usuarioController.deletarUsuario);

authRouters.post("/api/adocoes",usuarioController.adocaoUsuario);

authRouters.put("/api/minha-conta",validarDados(atualizarPerfilValidator),usuarioController.atualizarPerfil);

authRouters.put("/api/minha-conta/senha",usuarioController.alterarSenha);

authRouters.post("/api/recuperar-senha",usuarioController.solicitarRecuperacaoSenha);

authRouters.post("/api/redefinir-senha",usuarioController.redefinirSenha);

export default authRouters;