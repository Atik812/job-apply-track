import { z } from "zod";

import {
    WorkMode,
    EmploymentType,
    Eligibility
} from "@repo/db";

export const JobFilterSchema = z.object({

    search: z.string().trim().min(1).max(150).optional(),

    category: z.string().trim().min(1).optional(),

    location: z.string().trim().min(1).optional(),

    workMode: z.enum(WorkMode).optional(),

    employmentType: z.enum(EmploymentType).optional(),

    eligibility: z.enum(Eligibility).optional(),

    minSalary: z.coerce.number().int().nonnegative().optional(),

    experience: z.coerce.number().nonnegative().optional(),

    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(50).default(10),

    sort: z.enum(["latest", "oldest"]).default("latest")

});