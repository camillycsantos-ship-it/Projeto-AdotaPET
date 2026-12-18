import { array, ZodError } from "zod";
import { AppErrors } from "../errors/appErrors.js";
import prisma from "../config/dbConnectPostgres.js";
export function notFoundHandler(req, res, next) {
    next(new AppErrors(`Rota não encontrada: ${req.method} ${req.originalUrl}`, 404));
}
export function errorHandler(err, req, res, next) {
    if (err instanceof AppErrors) {
        res.status(err.statusCode).json({
            mensagem: err.message
        });
        return;
    }
    if (err instanceof SyntaxError && "status" in err &&
        err.status === 400 && "body" in err) {
        res.status(400).json({
            mensagem: "Json inválido no corpo da requisição."
        });
        return;
    }
    if (err instanceof ZodError) {
        const errorFormat = err.issues.map((issue) => ({
            campo: issue.path.join("."),
            mensagem: issue.message
        }));
        res.status(400).json({
            mensagem: "Erro de validação de dados.",
            erros: errorFormat
        });
        return;
    }
    if (typeof err === "object" && err !== null) {
        const prismaErr = err;
        if (prismaErr.code === "P2002") {
            const target = prismaErr.meta?.target;
            const campo = Array.isArray(target) ? target.join(", ") : target;
            res.status(409).json({
                mensagem: campo
                    ? `Já existe um registro cadastrado com este valor de campo: ${campo}.`
                    : "conflito de dados: registro duplicado no banco."
            });
            return;
        }
        if (prismaErr.code === "P2025") {
            res.status(400).json({
                mensagem: "Registro não encontrado no banco de dados."
            });
            return;
        }
        if (prismaErr.code === "P2003") {
            res.status(400).json({
                mensagem: "Operação inválida: referência a um registro inexistente"
            });
            return;
        }
        if (prismaErr.code === "P2023" ||
            prismaErr.name === "PrismaClientValidationError") {
            res.status(400).json({
                mensagem: "Formato de identificador ou parâmetro inválido."
            });
            return;
        }
        if (prismaErr.name === "TokenExpiredError") {
            res.status(401).json({
                mensagem: "Token expirado. Faça login novamente."
            });
            return;
        }
        if (prismaErr.name === "JsonWebTokenError") {
            res.status(401).json({
                mensagem: "Token de autenticação inválido."
            });
            return;
        }
    }
    console.error("[ERRO NÃO TRATADO]: ", err);
    res.status(500).json({
        mensagem: "Erro interno do servidor."
    });
}
//# sourceMappingURL=errorHandler.js.map