
import { api } from "../api/axios";

import type {
    ApplicationStatsResponse,
    ApplicationListResponse,
    ApplicationFilters,
    ApplyJobResponse
} from "../types/application";
import type {
    ApplicationDetailsResponse,
    WithdrawApplicationResponse
} from "../types/application";

export async function getApplicationStats() {

    const response =
        await api.get<ApplicationStatsResponse>(
            "/user/applications/stats"
        );

    return response.data;

}


export async function getApplications(
    filters: ApplicationFilters = {}
): Promise<ApplicationListResponse> {

    const response = await api.get<ApplicationListResponse>(
        "/user/applications",
        {
            params: filters
        }
    );

    return response.data;
}


export async function applyForJob(

    jobId: string,

    resume: File,

    onProgress?: (progress: number) => void

) {

    const formData = new FormData();

    formData.append("resume", resume);


    const response = await api.post<ApplyJobResponse>(

        `/user/jobs/${encodeURIComponent(jobId)}/apply`,

        formData,

        {

            timeout: 300000,

            onUploadProgress: event => {

                if (event.total && onProgress) {

                    const progress = Math.min(
                        100,
                        Math.round(
                            (event.loaded / event.total) * 100
                        )
                    );

                    onProgress(progress);

                }

            }

        }

    );

    return response.data;

}

export async function getApplicationDetails(

    applicationId: string,

    signal?: AbortSignal

) {

    const response =
        await api.get<ApplicationDetailsResponse>(

            `/user/applications/${encodeURIComponent(applicationId)}`,

            { signal }

        );

    return response.data;

}


export async function withdrawApplication(

    applicationId: string

) {

    const response =
        await api.patch<WithdrawApplicationResponse>(

            `/user/applications/${encodeURIComponent(applicationId)}/withdraw`

        );

    return response.data;

}
