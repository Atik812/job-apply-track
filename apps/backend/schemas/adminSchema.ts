import { z } from "zod";

export const RejectClientSchema = z.object({
    rejectionReason: z.string().trim().min(5).max(500)
});