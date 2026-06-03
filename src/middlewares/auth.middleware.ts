import type { Request, Response, NextFunction } from "express";
import { AppError } from "./error.middleware.js";

// Extender o Request do Express para suportar a propriedade user
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                role: string;
            };
        }
    }
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(new AppError(401, "Token missing or invalid"));
    }

    const token = authHeader.split(" ")[1];

    // Mock de decodificação de token para a Atividade Prática
    // Se o token for "admin-token", consideramos admin. Se for "user-token", consideramos user.
    if (token === "admin-token") {
        req.user = { id: "1", role: "admin" };
    } else if (token === "user-token") {
        req.user = { id: "2", role: "user" };
    } else {
        return next(new AppError(401, "Invalid token"));
    }

    next();
};
