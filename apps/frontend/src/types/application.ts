
export type ApplicationStatus =
    | "APPLIED"
    | "PROCESSING"
    | "UNDER_REVIEW"
    | "SHORTLISTED"
    | "SELECTED"
    | "REJECTED"
    | "WITHDRAWN";


export interface ApplicationStatistics {

    totalApplications: number;

    statusCounts: Record<ApplicationStatus, number>;

    pendingReview: number;

    activeApplications: number;

    completedApplications: number;

    recentApplications: number;

}


export interface ApplicationStatsResponse {

    message: string;

    statistics: ApplicationStatistics;

}


export interface ApplicationJob {

    id: string;

    title: string;

    company: string;

    category: string;

    location: string | null;

    workMode: "IN_OFFICE" | "REMOTE" | "HYBRID";

    employmentType:
        | "FULL_TIME"
        | "PART_TIME"
        | "INTERNSHIP"
        | "CONTRACT";

    minSalary: number | null;

    maxSalary: number | null;

    currency: string;

    status: "DRAFT" | "PUBLISHED" | "CLOSED";

    deadline: string | null;

}


export interface Application {

    id: string;

    status: ApplicationStatus;

    createdAt: string;

    updatedAt: string;

    job: ApplicationJob;

    resume: {
        id: string;
        fileName: string;
    };

}


export interface ApplicationListResponse {

    message: string;

    applications: Application[];

    pagination: {

        currentPage: number;

        limit: number;

        totalApplications: number;

        totalPages: number;

        hasNextPage: boolean;

        hasPreviousPage: boolean;

    };

}


export interface ApplicationFilters {

    status?: ApplicationStatus;

    page?: number;

    limit?: number;

    sort?: "latest" | "oldest";

}
export interface ApplyJobResponse {

    message: string;

    application: {

        id: string;

        jobId: string;

        resumeId: string;

        status: ApplicationStatus;

        createdAt: string;

    };

}


import type { Job } from "./job";

export interface ApplicationDetails {

    id: string;

    status: ApplicationStatus;

    createdAt: string;

    updatedAt: string;

    canWithdraw: boolean;

    job: Omit<Job, "createdAt" | "updatedAt">;

    resume: {

        id: string;

        fileName: string;

        createdAt: string;

    };

}


export interface ApplicationDetailsResponse {

    message: string;

    application: ApplicationDetails;

}


export interface WithdrawApplicationResponse {

    message: string;

    application: {

        id: string;

        status: ApplicationStatus;

        updatedAt: string;

        canWithdraw: boolean;

    };

}
