import { prisma, Role } from "@repo/db";
import { RegisterSchema } from "../schemas/authSchema";

async function createAdmin() {
    const parsedData = RegisterSchema.safeParse({
        name: process.env.ADMIN_NAME,
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD
    });

    if (!parsedData.success) {
        throw new Error("Invalid or missing ADMIN credentials");
    }

    const { name, email, password } = parsedData.data;

    const existingUser = await prisma.user.findUnique({
        where: {
            email
        }
    });

    if (existingUser) {
        if (existingUser.role === Role.ADMIN) {
            console.log("ADMIN account already exists");
            return;
        }

        throw new Error("Email already belongs to another account");
    }

    const hashedPassword = await Bun.password.hash(password);

    const admin = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role: Role.ADMIN
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });

    console.log("ADMIN created successfully");
    console.log(admin);
}

try {
    await createAdmin();
} catch (error) {
    console.error(error);
    process.exitCode = 1;
} finally {
    await prisma.$disconnect();
}