import { z } from "zod";

export const RejectRecruiterSchema = z.object({
    rejectionReason: z.string()
        .trim()
        .min(5, "Enter at least 5 characters")
        .max(500, "Maximum 500 characters allowed")
});

export type RejectRecruiterForm =
    z.infer<typeof RejectRecruiterSchema>;