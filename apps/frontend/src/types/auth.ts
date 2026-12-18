export type Role = "USER" | "CLIENT" | "ADMIN";

export type VerificationStatus =
    | "PENDING"
    | "VERIFIED"
    | "REJECTED";

export interface AuthUser {
    id: string;
    name: string;
    email: string;
    role: Role;
    verificationStatus: VerificationStatus | null;
}

export interface LoginResponse {
    message: string;
    token: string;
    user: AuthUser;
}

export interface RegisterResponse {
    message: string;
}

export interface ApiError {
    message?: string;
}