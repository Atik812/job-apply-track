
import type {
    ApplicationStatus
} from "./application";

export type WorkMode =
    | "IN_OFFICE"
    | "REMOTE"
    | "HYBRID";

export type EmploymentType =
    | "FULL_TIME"
    | "PART_TIME"
    | "INTERNSHIP"
    | "CONTRACT";

export type Eligibility =
    | "FRESHER"
    | "EXPERIENCED"
    | "STUDENT";

export type JobStatus =
    | "DRAFT"
    | "PUBLISHED"
    | "CLOSED";


export interface Job {

    id: string;
    title: string;
    company: string;
    category: string;
    location: string | null;

    openings: number;

    minSalary: number | null;
    maxSalary: number | null;
    currency: string;

    workMode: WorkMode;
    employmentType: EmploymentType;
    eligibility: Eligibility[];

    minExperience: number | null;
    maxExperience: number | null;

    aboutCompany: string | null;
    description: string;
    responsibilities: string[];

    deadline: string | null;
    status: JobStatus;

    createdAt: string;
    updatedAt: string;

}


export interface JobFilters {

    search?: string;
    category?: string;
    location?: string;

    workMode?: WorkMode;
    employmentType?: EmploymentType;
    eligibility?: Eligibility;

    minSalary?: number;
    experience?: number;

    page?: number;
    limit?: number;

    sort?: "latest" | "oldest";

}


export interface JobListResponse {

    message?: string;

    jobs: Job[];

    pagination: {

        currentPage: number;
        limit: number;
        totalJobs: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;

    };

}


export interface JobDetailsResponse {

    message?: string;

    job: Job;

    hasApplied: boolean;

    application: {

        id: string;
        status: ApplicationStatus;
        createdAt: string;

    } | null;

}
