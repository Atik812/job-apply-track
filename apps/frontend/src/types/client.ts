
import type { Job } from "./job";

import type { VerificationStatus } from "./auth";
import type {
    WorkMode,
    EmploymentType,
    Eligibility
} from "./job";

export interface ClientVerification {

    companyName: string;
    verificationStatus: VerificationStatus;
    rejectionReason: string | null;
    verifiedAt: string | null;

}


export interface ClientJobStatistics {

    totalJobs: number;
    publishedJobs: number;
    closedJobs: number;
    totalApplications: number;

}


export interface ClientJob extends Job {

    _count: {
        applications: number;
    };

}


export interface ClientVerificationResponse {

    message: string;
    clientProfile: ClientVerification;

}


export interface ClientJobStatsResponse {

    message: string;
    statistics: ClientJobStatistics;

}


export interface ClientJobsResponse {

    message: string;
    totalJobs: number;
    jobs: ClientJob[];

}
export interface CreateJobInput {

    title: string;
    category: string;
    location?: string;

    openings: number;

    minSalary?: number;
    maxSalary?: number;

    workMode: WorkMode;
    employmentType: EmploymentType;

    eligibility: Eligibility[];

    minExperience?: number;
    maxExperience?: number;

    aboutCompany?: string;

    description: string;

    responsibilities: string[];

    deadline?: string;

}


export interface CreateJobResponse {

    message: string;
    job: Job;

}


export interface ClientJobDetailsResponse {

    message: string;
    job: ClientJob;

}


export interface CloseJobResponse {

    message: string;

}