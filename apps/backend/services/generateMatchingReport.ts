import {
    extractCandidateSkills
} from "./extractCandidateSkills";

import { matchSkills } from "./matchSkills";

import {analyzeCandidateContext} from "./analyzeCandidateContext";

import {
    getRelevantResumeData
} from "../utils/getRelevantResumeData";

import {
    JobRequirementsSchema
} from "../schemas/jobRequirementsSchema";

import type {
    ContextualAnalysis
} from "../schemas/contextualAnalysisSchema";

type MatchingInput = {
    jobTitle: string;
    requirements: unknown;
    resumeData: unknown;
};

export async function generateMatchingReport(
    input: MatchingInput
) {

    // 1. Validate job requirements

    const requirements = JobRequirementsSchema.parse(
        input.requirements
    );

    // 2. Select relevant resume sections

    const resumeData = getRelevantResumeData(
        input.resumeData
    );

    // 3. Extract candidate skills

    const candidate = extractCandidateSkills(
        resumeData
    );

    // 4. Match required skills

    const requiredResult = matchSkills(
        requirements.requiredSkills,
        candidate.skills
    );

    // 5. Match preferred skills

    const preferredResult = matchSkills(
        requirements.preferredSkills,
        candidate.skills
    );

    // 6. Generate AI contextual analysis

    let contextualAnalysis: ContextualAnalysis | null = null;

    let analysisStatus: "COMPLETE" | "PARTIAL" = "COMPLETE";

    const warnings: string[] = [];

    try {

        contextualAnalysis = await analyzeCandidateContext({

            jobTitle: input.jobTitle,

            requirements,

            resumeData

        });

    } catch {

        analysisStatus = "PARTIAL";

        warnings.push(
            "AI contextual analysis is currently unavailable."
        );

    }

    // 7. Return combined report

    return {

        version: "1.0",

        jobTitle: input.jobTitle,

        analysisStatus,

        candidateSkills: {

            totalSkills: candidate.totalSkills,

            skills: candidate.skills,

            evidence: candidate.evidence

        },

        skillAnalysis: {

            required: requiredResult,

            preferred: preferredResult

        },

        contextualAnalysis,

        warnings,

        generatedAt: new Date().toISOString()

    };

}