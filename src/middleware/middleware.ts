
import type { Request, Response, NextFunction } from "express";
import { auth } from "../lib/auth";
// your betterAuth instance

export const requireAuth = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const session = await auth.api.getSession({
            headers: req.headers as any,
        });

        if (!session) {
            return res.status(401).json({
                message: "Unauthorized. Please login first.",
            });
        }

        // attach user to request
        (req as any).user = session.user;

        next();
    } catch (error) {
        return res.status(500).json({
            message: "Authentication failed",
        });
    }
};
