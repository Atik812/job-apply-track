import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

export const prisma = new PrismaClient({
  adapter,
});
export {
    Role,
    JobStatus,
    ApplicationStatus,
    VerificationStatus,
    WorkMode,
    EmploymentType,
    Eligibility
} from "./generated/prisma/enums";

export type {
    User,
    Job,
    Resume,
    Application,
    ClientProfile
} from "./generated/prisma/client";
export type { Prisma } from "./generated/prisma/client";