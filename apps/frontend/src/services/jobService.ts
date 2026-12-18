
import { api } from "../api/axios";

import type {
    JobFilters,
    JobListResponse,
    JobDetailsResponse
} from "../types/job";


export async function getJobs(
    filters: JobFilters = {},
    signal?: AbortSignal
) {

    const response = await api.get<JobListResponse>(
        "/user/jobs",
        {
            params: filters,
            signal
        }
    );

    return response.data;

}


export async function getJobDetails(
    jobId: string,
    signal?: AbortSignal
) {

    const response = await api.get<JobDetailsResponse>(
        `/user/jobs/${encodeURIComponent(jobId)}`,
        { signal }
    );

    return response.data;

}
