import { Router } from "express";
import { Role,prisma,VerificationStatus } from "@repo/db";
import { RejectClientSchema } from "../schemas/adminSchema";
import { authMiddleware } from "../middleware/authMiddleware";
import { roleMiddleware } from "../middleware/roleMiddleware";

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware(Role.ADMIN));

router.get("/test", (req, res) => {
    return res.status(200).json({
        message: "Welcome to the ADMIN dashboard",
        user: req.user
    });
});

router.get("/clients", async (req, res) => {
    try {
        const clients = await prisma.clientProfile.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            message: "Clients fetched successfully",
            totalClients: clients.length,
            clients
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/clients/pending", async (req, res) => {
    try {
        const clients = await prisma.clientProfile.findMany({
            where: {
                verificationStatus: VerificationStatus.PENDING
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                }
            },
            orderBy: {
                createdAt: "asc"
            }
        });

        return res.status(200).json({
            message: "Pending clients fetched successfully",
            totalPending: clients.length,
            clients
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/clients/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const client = await prisma.clientProfile.findUnique({
            where: {
                id
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                }
            }
        });

        if (!client) {
            return res.status(404).json({
                message: "Client not found"
            });
        }

        return res.status(200).json({
            message: "Client fetched successfully",
            client
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.patch("/clients/:id/verify", async (req, res) => {
    try {
        const { id } = req.params;

        const result = await prisma.clientProfile.updateMany({
            where: {
                id,
                verificationStatus: VerificationStatus.PENDING
            },
            data: {
                verificationStatus: VerificationStatus.VERIFIED,
                verifiedAt: new Date(),
                rejectionReason: null
            }
        });

        if (result.count === 0) {
            const client = await prisma.clientProfile.findUnique({
                where: { id }
            });

            if (!client) {
                return res.status(404).json({
                    message: "Client not found"
                });
            }

            return res.status(409).json({
                message: "Client is not pending verification"
            });
        }

        return res.status(200).json({
            message: "Client verified successfully",
            verificationStatus: VerificationStatus.VERIFIED
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.patch("/clients/:id/reject", async (req, res) => {
    try {
        const { id } = req.params;

        const parsedData = RejectClientSchema.safeParse(req.body);

        if (!parsedData.success) {
            return res.status(400).json({
                message: "Invalid rejection reason",
                errors: parsedData.error.issues
            });
        }

        const result = await prisma.clientProfile.updateMany({
            where: {
                id,
                verificationStatus: VerificationStatus.PENDING
            },
            data: {
                verificationStatus: VerificationStatus.REJECTED,
                rejectionReason: parsedData.data.rejectionReason,
                verifiedAt: null
            }
        });

        if (result.count === 0) {
            const client = await prisma.clientProfile.findUnique({
                where: { id }
            });

            if (!client) {
                return res.status(404).json({
                    message: "Client not found"
                });
            }

            return res.status(409).json({
                message: "Client is not pending verification"
            });
        }

        return res.status(200).json({
            message: "Client rejected successfully",
            verificationStatus: VerificationStatus.REJECTED
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

export default router;