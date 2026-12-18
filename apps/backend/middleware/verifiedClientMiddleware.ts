import type {Request,Response,NextFunction} from "express";

import {prisma,Role,VerificationStatus} from "@repo/db";

export async function verifiedClientMiddleware(req: Request,res: Response,next: NextFunction) {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        if (req.user.role !== Role.CLIENT) {
            return res.status(403).json({
                message: "Only clients can access this resource"
            });
        }

        const clientProfile = await prisma.clientProfile.findUnique({
            where: {
                userId: req.user.userId
            },
            select: {
                verificationStatus: true,
                rejectionReason: true
            }
        });

        if (!clientProfile) {
            return res.status(403).json({
                message: "Client profile not found"
            });
        }

        if (
            clientProfile.verificationStatus !==
            VerificationStatus.VERIFIED
        ) {
            return res.status(403).json({
                message: "Client verification required",
                verificationStatus: clientProfile.verificationStatus,
                rejectionReason: clientProfile.rejectionReason
            });
        }

        next();

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}