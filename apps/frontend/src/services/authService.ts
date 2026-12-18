import { api } from "../api/axios";

import type {
    LoginFormData,
    RegisterFormData,
    ClientRegisterFormData
} from "../schemas/authSchema";

import type {
    LoginResponse,
    RegisterResponse
} from "../types/auth";


export async function login(data: LoginFormData) {

    const response = await api.post<LoginResponse>(
        "/auth/login",
        data
    );

    return response.data;

}


export async function registerUser(data: RegisterFormData) {

    const response = await api.post<RegisterResponse>(
        "/auth/register/user",
        {
            name: data.name,
            email: data.email,
            password: data.password
        }
    );

    return response.data;

}


export async function registerClient(
    data: ClientRegisterFormData
) {

    const response = await api.post<RegisterResponse>(
        "/auth/register/client",
        {
            name: data.name,
            email: data.email,
            password: data.password,

            companyName: data.companyName,
            companyEmail: data.companyEmail,
            companyWebsite: data.companyWebsite || undefined,
            designation: data.designation,
            companyDescription:
                data.companyDescription || undefined
        }
    );

    return response.data;

}
export async function getCurrentUser(token: string) {

    const response = await api.get("/auth/me", {

        headers: {
            Authorization: `Bearer ${token}`
        }

    });

    return response.data;

}