import jwt from "jsonwebtoken";
import { Role } from "@repo/db";

import z from "zod";

const TokenSchema = z.object({
    userId: z.string().uuid(),
    role: z.enum(Role)
});

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
}

export function generateToken(userId: string, role: Role) {
    return jwt.sign(
        {
            userId,
            role
        },
        JWT_SECRET!,
        {
            algorithm: "HS256",
            expiresIn: "1h"
        }
    );
}

export function verifyToken(token: string) {
    const decoded = jwt.verify(token, JWT_SECRET!, {
        algorithms: ["HS256"]
    });

    return TokenSchema.parse(decoded);
}