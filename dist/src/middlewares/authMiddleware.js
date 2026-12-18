import "dotenv/config";
import jwt from "jsonwebtoken";
import { rlsStorage } from "../config/dbConnectPostgres.js";
export function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        res.status(401).json({
            message: "Token de autenticação não fornecido."
        });
        return;
    }
    const parts = authHeader.split(" ");
    const [scheme, token] = parts;
    if (parts.length !== 2 || scheme !== "Bearer" || !token) {
        res.status(401).json({
            message: "Token mal formato. Use o padrão: Bearer <token>."
        });
        return;
    }
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
        console.error("JWT_SECRET não configurado.");
        res.status(500).json({
            message: "Erro de configuração interna do servidor."
        });
        return;
    }
    try {
        const decoded = jwt.verify(token, jwtSecret);
        if (typeof decoded === "string" || !decoded.sub) {
            res.status(401).json({
                message: "Token inválido."
            });
            return;
        }
        req.userId = decoded.sub;
        rlsStorage.run(decoded.sub, () => {
            next();
        });
    }
    catch (error) {
        res.status(401).json({
            message: "Token inválido ou expirado."
        });
    }
}
//# sourceMappingURL=authMiddleware.js.map