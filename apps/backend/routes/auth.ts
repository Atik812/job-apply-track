import { Router } from "express";
import {prisma, Role,VerificationStatus} from "@repo/db";
import { generateToken } from "../utils/jwt";
import {RegisterSchema,ClientRegisterSchema,LoginSchema} from "../schemas/authSchema";
import { authMiddleware } from "../middleware/authMiddleware";
const router = Router();

router.post("/register/user", async (req, res) => {
    try {
        const parsedData = RegisterSchema.safeParse(req.body);

        if (!parsedData.success) {
            return res.status(400).json({
                message: "Invalid input",
                errors: parsedData.error.issues
            });
        }

        const { name, email, password } = parsedData.data;

        const existingUser = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await Bun.password.hash(password);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: Role.USER
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true
            }
        });

        return res.status(201).json({
            message: "User registered successfully",
            user
        });

    } catch (error) {
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "P2002"
        ) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.post("/register/client", async (req, res) => {
    try {
        const parsedData = ClientRegisterSchema.safeParse(req.body);

        if (!parsedData.success) {
            return res.status(400).json({
                message: "Invalid input",
                errors: parsedData.error.issues
            });
        }

        const {
            name,
            email,
            password,
            companyName,
            companyEmail,
            companyWebsite,
            designation,
            companyDescription
        } = parsedData.data;

        const existingUser = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await Bun.password.hash(password);

        const client = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: Role.CLIENT,

                clientProfile: {
                    create: {
                        companyName,
                        companyEmail,
                        companyWebsite,
                        designation,
                        companyDescription,
                        verificationStatus: VerificationStatus.PENDING
                    }
                }
            },

            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                clientProfile: true
            }
        });

        return res.status(201).json({
            message: "Client registered successfully. Awaiting admin verification.",
            client
        });

    } catch (error) {
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "P2002"
        ) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.post("/login", async (req, res) => {
    try {
        const parsedData = LoginSchema.safeParse(req.body);

        if (!parsedData.success) {
            return res.status(400).json({
                message: "Invalid input",
                errors: parsedData.error.issues
            });
        }

        const { email, password } = parsedData.data;

        const user = await prisma.user.findUnique({
            where: {
                email
            },
            include: {
                clientProfile: true
            }
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await Bun.password.verify(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = generateToken(user.id, user.role);

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                verificationStatus:
                    user.clientProfile?.verificationStatus ?? null
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/me", authMiddleware, async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: req.user!.userId
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                clientProfile: true
            }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

export default router;