import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";

declare global{
    namespace Express {
        interface Request{
            userId?: string;
        }
    }
}

export function authMiddleware(req: Request, res: Response, nes: NextFunction): void{
    const authHeader = req.headers.authorization;
    if(!authHeader){
        res.status(401).json({
            mensagem: "Token de acesso de autenticação não fornecido."
        });
        return;
    }
}