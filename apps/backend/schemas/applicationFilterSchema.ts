import { z } from "zod";
import { ApplicationStatus } from "@repo/db";

export const ApplicationFilterSchema = z.object({

    status: z.enum(ApplicationStatus).optional(),

    page: z.coerce.number()
        .int()
        .positive()
        .default(1),

    limit: z.coerce.number()
        .int()
        .positive()
        .max(50)
        .default(10),

    sort: z.enum([
        "latest",
        "oldest"
    ]).default("latest")

});