
import type {
    ApplicationStatus,
    ApplicationFilters,
    ApplicationListResponse
} from "./application";

import type { JobStatus } from "./job";


export interface Applicant {

    id: string;
    status: ApplicationStatus;
    createdAt: string;
    updatedAt: string;

    user: {
        id: string;
        name: string;
    };

    resume: {
        id: string;
        fileName: string;
    };

}


export interface ApplicantJob {

    id: string;
    title: string;
    company: string;
    status: JobStatus;

}


export interface ApplicantsResponse {

    message: string;
    job: ApplicantJob;
    applications: Applicant[];

    pagination: ApplicationListResponse["pagination"];

}


export interface ApplicantStatistics {

    totalApplications: number;

    statusCounts: Record<ApplicationStatus, number>;

    pendingReview: number;

    remainingOpenings: number;

}


export interface ApplicantStatsResponse {

    message: string;

    job: ApplicantJob & {
        openings: number;
    };

    statistics: ApplicantStatistics;

}


export type ApplicantFilters = ApplicationFilters;


export interface SkillMatch {

    matchedSkills: string[];
    missingSkills: string[];

    totalSkills: number;
    matchedCount: number;

    coverage: number | null;

}


export type EvidenceStatus =
    | "EVIDENCED"
    | "PARTIALLY_EVIDENCED"
    | "NOT_EVIDENCED"
    | "UNCLEAR";


export interface RequirementEvidence {

    requirement: string;
    status: EvidenceStatus;
    evidence: string[];
    explanation: string;

}


export interface ProjectEvidence {

    projectTitle: string;
    relatedResponsibilities: string[];
    evidence: string[];
    explanation: string;

}


export interface ContextualAnalysis {

    projectAnalysis: ProjectEvidence[];

    experienceAnalysis: RequirementEvidence[];

    educationAnalysis: RequirementEvidence[];

    certificationAnalysis: RequirementEvidence[];

    responsibilityAnalysis: RequirementEvidence[];

    uncertainties: string[];

    summary: string;

}


export interface MatchingAnalysis {

    version?: string;

    analysisStatus:
        | "COMPLETE"
        | "PARTIAL"
        | "FAILED";

    jobTitle?: string;

    skillAnalysis?: {

        required: SkillMatch;

        preferred: SkillMatch;

    };

    contextualAnalysis?: ContextualAnalysis | null;

    warnings?: string[];

    generatedAt?: string;

}


export interface ApplicantDetails {

    id: string;
    status: ApplicationStatus;
    createdAt: string;
    updatedAt?: string;

    analysis?: MatchingAnalysis | null;

    user?: {
        id: string;
        name: string;
        email: string;
    };

    job: {

        id: string;
        title: string;

        company?: string;
        category?: string;
        description?: string;
        responsibilities?: string[];
        status?: JobStatus;
        openings?: number;

    };

    resume?: {

        id: string;
        fileName: string;
        parsedData: unknown;
        createdAt: string;

    };

}


export interface ApplicantDetailsResponse {

    message: string;

    application: ApplicantDetails;

}


export type RecruiterDecision =
    | "SHORTLISTED"
    | "SELECTED"
    | "REJECTED";


export interface UpdateApplicantStatusInput {

    applicationId: string;

    status: RecruiterDecision;

}


export interface UpdateApplicantStatusResponse {

    message: string;

    application: {
        id: string;
        status: ApplicationStatus;
        updatedAt: string;
    };

}
