import type {
    Role,
    VerificationStatus
} from "./auth";

export interface RecruiterProfile {
    id: string;
    companyName: string;
    companyWebsite: string | null;
    companyEmail: string;
    designation: string;
    companyDescription: string | null;

    verificationStatus: VerificationStatus;
    rejectionReason: string | null;
    verifiedAt: string | null;

    userId: string;
    createdAt: string;
    updatedAt: string;

    user: {
        id: string;
        name: string;
        email: string;
        role: Role;
    };
}

export interface RecruitersResponse {
    message?: string;
    clients: RecruiterProfile[];
}

export interface RecruiterDetailsResponse {
    message?: string;
    client: RecruiterProfile;
}

export interface AdminStatistics {
    totalRecruiters: number;
    pendingRecruiters: number;
    verifiedRecruiters: number;
    rejectedRecruiters: number;
}

export interface VerificationResponse {
    message: string;
}

export interface RejectRecruiterInput {
    clientId: string;
    rejectionReason: string;
}