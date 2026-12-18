import { api } from "../api/axios";

import type {
    RecruitersResponse,
    RecruiterDetailsResponse,
    VerificationResponse,
    RejectRecruiterInput
} from "../types/admin";

export async function getRecruiters(
    signal?: AbortSignal
) {
    const response = await api.get<RecruitersResponse>(
        "/admin/clients",
        { signal }
    );

    return response.data;
}

export async function getPendingRecruiters(
    signal?: AbortSignal
) {
    const response = await api.get<RecruitersResponse>(
        "/admin/clients/pending",
        { signal }
    );

    return response.data;
}

export async function getRecruiterDetails(
    clientId: string,
    signal?: AbortSignal
) {
    const response =
        await api.get<RecruiterDetailsResponse>(
            `/admin/clients/${encodeURIComponent(clientId)}`,
            { signal }
        );

    return response.data;
}

export async function verifyRecruiter(
    clientId: string
) {
    const response =
        await api.patch<VerificationResponse>(
            `/admin/clients/${encodeURIComponent(clientId)}/verify`
        );

    return response.data;
}

export async function rejectRecruiter({
    clientId,
    rejectionReason
}: RejectRecruiterInput) {
    const response =
        await api.patch<VerificationResponse>(
            `/admin/clients/${encodeURIComponent(clientId)}/reject`,
            { rejectionReason }
        );

    return response.data;
}