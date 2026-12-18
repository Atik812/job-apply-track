import { z } from "zod";

export const JobRequirementsSchema = z.object({

    jobCategory: z.enum([
        "CODING",
        "NON_CODING",
        "MIXED",
        "UNKNOWN"
    ]),

    requiredSkills: z.array(z.string()),

    preferredSkills: z.array(z.string()),

    eligibleDegrees: z.array(z.string()),

    eligibleBranches: z.array(z.string()),

    educationRequired: z.boolean().nullable(),

    equivalentQualificationsAccepted: z.boolean().nullable(),

    minExperience: z.number().nonnegative().nullable(),

    maxExperience: z.number().nonnegative().nullable(),

    softSkills: z.array(z.string()),

    certifications: z.array(z.string()),

    keyResponsibilities: z.array(z.string())

});

export type JobRequirements = z.infer<
    typeof JobRequirementsSchema
>;