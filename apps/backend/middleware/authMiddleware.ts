import type {
    Request,
    Response,
    NextFunction
} from "express";

import { prisma } from "@repo/db";
import { verifyToken } from "../utils/jwt";

export async function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentication token required"
        });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
    return res.status(401).json({
        message: "Authentication token required"
    });
}

    let decoded;

    try {
        decoded = verifyToken(token);
    } catch {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }

    try {
        const user = await prisma.user.findUnique({
            where: {
                id: decoded.userId
            },
            select: {
                id: true,
                role: true
            }
        });

        if (!user) {
            return res.status(401).json({
                message: "Account no longer exists"
            });
        }

        req.user = {
            userId: user.id,
            role: user.role
        };

        next();

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}