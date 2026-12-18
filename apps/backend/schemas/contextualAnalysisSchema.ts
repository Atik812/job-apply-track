import { z } from "zod";

const EvidenceStatusSchema = z.enum([
    "EVIDENCED",
    "PARTIALLY_EVIDENCED",
    "NOT_EVIDENCED",
    "UNCLEAR"
]);

const EvidenceSchema = z.object({
    requirement: z.string(),
    status: EvidenceStatusSchema,
    evidence: z.array(z.string()),
    explanation: z.string()
});

export const ContextualAnalysisSchema = z.object({

    projectAnalysis: z.array(
        z.object({
            projectTitle: z.string(),
            relatedResponsibilities: z.array(z.string()),
            evidence: z.array(z.string()),
            explanation: z.string()
        })
    ),

    experienceAnalysis: z.array(EvidenceSchema),

    educationAnalysis: z.array(EvidenceSchema),

    certificationAnalysis: z.array(EvidenceSchema),

    responsibilityAnalysis: z.array(EvidenceSchema),

    uncertainties: z.array(z.string()),

    summary: z.string()

});

export type ContextualAnalysis = z.infer<
    typeof ContextualAnalysisSchema
>;