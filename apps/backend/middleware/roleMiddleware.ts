import type {
    Request,
    Response,
    NextFunction
} from "express";

import type { Role } from "@repo/db";

export function roleMiddleware(...allowedRoles: Role[]) {

    return (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        next();
    };
}