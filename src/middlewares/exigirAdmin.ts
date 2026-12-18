import type { Request, Response, NextFunction } from "express";
import { MongoUserRepository } from "../repositories/MongoUserRepository.js";
import { PostgresUserRepository } from "../repositories/PostgresUserRepository.js";
import type { IUserRepository } from "../repositories/IUsuarioRepository.js";

const dbType = (process.env.DB_TYPE || "mongo").toLowerCase();

let userRepository: IUserRepository;

if (dbType === "mongo") {
    userRepository = new MongoUserRepository();
} else if (dbType === "postgre") {
    userRepository = new PostgresUserRepository();
} else {
    throw new Error(`DB_TYPE inválido: ${dbType}`);
}

export async function exigirAdmin(
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (!req.session.userId) {
        return res.status(401).json({
            mensagem: "Faça login para continuar."
        });
    }

    try {
        const usuario = await userRepository.findById(
            req.session.userId
        );

        if (!usuario) {
            return res.status(404).json({
                mensagem: "Usuário não encontrado."
            });
        }

        if (!usuario.admin) {
            return res.status(403).json({
                mensagem: "Apenas administradores podem realizar esta ação."
            });
        }

        return next();

    } catch (error) {
        console.error(
            "Erro ao verificar permissão de administrador:",
            error
        );

        return res.status(500).json({
            mensagem: "Não foi possível verificar suas permissões."
        });
    }
}

export async function exigirAdminOuProprio(
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (!req.session.userId) {
        return res.status(401).json({
            mensagem: "Faça login para continuar."
        });
    }

    if (String(req.params.id) === req.session.userId) {
        return next();
    }

    return exigirAdmin(req, res, next);
}
