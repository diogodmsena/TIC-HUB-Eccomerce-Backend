import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export class AppError extends Error {
    constructor(public statusCode: number, public message: string) {
        super(message);
    }
}

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof ZodError) {
        const errors = err.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message
        }));
        console.error(`[ERROR] 400 - Validation Error`);
        res.status(400).json({ status: "error", statusCode: 400, message: "Validation failed", errors });
        return;
    }

    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    console.error(`[ERROR] ${statusCode} - ${message}`);
    
    res.status(statusCode).json({
        status: "error",
        statusCode,
        message
    });
};
