import { api } from "../api/axios";

import type {
    ClientVerificationResponse,
    ClientJobStatsResponse,
    ClientJobsResponse
} from "../types/client";
import type {
    CreateJobInput,
    CreateJobResponse,
    ClientJobDetailsResponse,
    CloseJobResponse
} from "../types/client";
export async function getClientVerification(
    signal?: AbortSignal
) {
    const response = await api.get<ClientVerificationResponse>(
        "/client/verification-status",
        { signal }
    );

    return response.data;
}

export async function getClientJobStats(
    signal?: AbortSignal
) {
    const response = await api.get<ClientJobStatsResponse>(
        "/client/jobs/stats",
        { signal }
    );

    return response.data;
}

export async function getClientJobs(
    signal?: AbortSignal
) {
    const response = await api.get<ClientJobsResponse>(
        "/client/jobs",
        { signal }
    );

    return response.data;
}

export async function createJob(
    data: CreateJobInput
) {

    const response = await api.post<CreateJobResponse>(
        "/client/jobs",
        data
    );

    return response.data;

}


export async function getClientJobDetails(
    jobId: string,
    signal?: AbortSignal
) {

    const response = await api.get<ClientJobDetailsResponse>(
        `/client/jobs/${encodeURIComponent(jobId)}`,
        { signal }
    );

    return response.data;

}


export async function closeJob(
    jobId: string
) {

    const response = await api.patch<CloseJobResponse>(
        `/client/jobs/${encodeURIComponent(jobId)}/close`
    );

    return response.data;

}
