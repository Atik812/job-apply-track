import { z } from "zod";
import { ApplicationStatus } from "@repo/db";

export const UpdateApplicationStatusSchema = z.object({

    status: z.enum([
        ApplicationStatus.SHORTLISTED,
        ApplicationStatus.SELECTED,
        ApplicationStatus.REJECTED
    ])

}).strict();