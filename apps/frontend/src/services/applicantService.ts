
import { api } from "../api/axios";

import type {
    ApplicantFilters,
    ApplicantsResponse,
    ApplicantStatsResponse,
    ApplicantDetailsResponse,
    UpdateApplicantStatusInput,
    UpdateApplicantStatusResponse
} from "../types/applicant";


export async function getApplicants(

    jobId: string,

    filters: ApplicantFilters = {},

    signal?: AbortSignal

) {

    const response = await api.get<ApplicantsResponse>(

        `/client/jobs/${encodeURIComponent(jobId)}/applications`,

        {
            params: filters,
            signal
        }

    );

    return response.data;

}


export async function getApplicantStats(

    jobId: string,

    signal?: AbortSignal

) {

    const response = await api.get<ApplicantStatsResponse>(

        `/client/jobs/${encodeURIComponent(jobId)}/applications/stats`,

        { signal }

    );

    return response.data;

}


export async function getApplicantDetails(

    applicationId: string,

    signal?: AbortSignal

) {

    const response = await api.get<ApplicantDetailsResponse>(

        `/client/applications/${encodeURIComponent(applicationId)}`,

        { signal }

    );

    return response.data;

}


export async function updateApplicantStatus({

    applicationId,

    status

}: UpdateApplicantStatusInput) {

    const response =
        await api.patch<UpdateApplicantStatusResponse>(

            `/client/applications/${encodeURIComponent(applicationId)}/status`,

            { status }

        );

    return response.data;

}
