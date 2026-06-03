import type { Request, Response, NextFunction } from "express";
import { AppError } from "./error.middleware.js";

export const authorize = (requiredRole: string) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return next(new AppError(401, "User not authenticated"));
        }

        if (req.user.role !== requiredRole) {
            return next(new AppError(403, "Forbidden: Insufficient role permissions"));
        }

        next();
    };
};
